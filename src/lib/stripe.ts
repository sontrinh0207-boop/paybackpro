/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

import Stripe from 'stripe';
import { getBaseUrl } from '@/lib/utils/get-url';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

// Initialize Stripe only if secret key is configured
export const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, {
      apiVersion: '2025-12-15.clover',
      typescript: true,
    })
  : null;

// Helper to ensure Stripe is configured before use
export function requireStripe(): Stripe {
  if (!stripe) {
    throw new Error('Stripe is not configured. Add STRIPE_SECRET_KEY to environment variables.');
  }
  return stripe;
}

// Cache for resolved price IDs (product+interval -> priceId)
const priceIdCache = new Map<string, string>();

/**
 * Resolve a Stripe product ID to its active recurring price ID.
 * Results are cached in memory to avoid repeated API calls.
 */
export async function resolvePriceId(
  productId: string,
  interval: 'month' | 'year'
): Promise<string | null> {
  if (!stripe || !productId) return null;

  const cacheKey = `${productId}:${interval}`;
  const cached = priceIdCache.get(cacheKey);
  if (cached) {
    console.log(`[Stripe] Price ID cache hit: ${cacheKey} -> ${cached}`);
    return cached;
  }

  try {
    const prices = await stripe.prices.list({
      product: productId,
      active: true,
      type: 'recurring',
      limit: 10,
    });

    const match = prices.data.find(
      (p) => p.recurring?.interval === interval
    );

    if (match) {
      priceIdCache.set(cacheKey, match.id);
      console.log(`[Stripe] Resolved ${productId} (${interval}) -> ${match.id}`);
      return match.id;
    }

    console.error(`[Stripe] No active ${interval} price found for product ${productId}`);
    return null;
  } catch (error) {
    console.error(`[Stripe] Failed to resolve price for product ${productId}:`, error);
    return null;
  }
}

export async function createCheckoutSession(
  userId: string,
  priceId: string,
  customerEmail: string
) {
  if (!stripe) {
    throw new Error(
      'Stripe is not configured. Add STRIPE_SECRET_KEY to your .env.local file.'
    );
  }

  const baseUrl = getBaseUrl();
  console.log('[Stripe Checkout] Using base URL:', baseUrl);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${baseUrl}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/`,
      customer_email: customerEmail,
      metadata: {
        userId,
      },
      subscription_data: {
        metadata: {
          userId,
        },
      },
      allow_promotion_codes: true,
      billing_address_collection: 'auto',
    });

    return session;
  } catch (error) {
    console.error('Stripe checkout session creation failed:', error);
    throw error;
  }
}

export async function createBillingPortalSession(customerId: string) {
  if (!stripe) {
    throw new Error(
      'Stripe is not configured. Add STRIPE_SECRET_KEY to your .env.local file.'
    );
  }

  const baseUrl = getBaseUrl();
  console.log('[Stripe Portal] Using base URL:', baseUrl);

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${baseUrl}/dashboard`,
  });

  return session;
}

// Helper to verify webhook signatures
export function constructWebhookEvent(
  payload: string,
  signature: string,
  webhookSecret: string
): Stripe.Event {
  if (!stripe) {
    throw new Error('Stripe is not configured');
  }

  return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
}
