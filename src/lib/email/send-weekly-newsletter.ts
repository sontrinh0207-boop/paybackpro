/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';
import { buildWeeklyPicksEmail, WeeklyPickData } from './weekly-picks-template';

export interface SendNewsletterResult {
  sent: number;
  failed: number;
  errors: string[];
}

/**
 * Generate a secure unsubscribe token
 */
export function generateUnsubscribeToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Send weekly newsletter to all active subscribers
 */
export async function sendWeeklyNewsletter(
  picks: WeeklyPickData[],
  weekStart: string
): Promise<SendNewsletterResult> {
  const errors: string[] = [];
  let sent = 0;
  let failed = 0;

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return { sent: 0, failed: 0, errors: ['RESEND_API_KEY not configured'] };
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    return { sent: 0, failed: 0, errors: ['Supabase not configured'] };
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  // Fetch active subscribers with unsubscribe tokens
  const { data: subscribers, error: fetchError } = await supabase
    .from('email_subscribers')
    .select('email, unsubscribe_token')
    .eq('is_active', true);

  if (fetchError) {
    return { sent: 0, failed: 0, errors: [fetchError.message] };
  }

  if (!subscribers || subscribers.length === 0) {
    return { sent: 0, failed: 0, errors: ['No active subscribers'] };
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.pickstocks.io';
  const fromEmail = process.env.ADMIN_NOTIFICATION_FROM || 'picks@pickstocks.io';

  // Send emails in batches of 10 to avoid rate limits
  const batchSize = 10;
  for (let i = 0; i < subscribers.length; i += batchSize) {
    const batch = subscribers.slice(i, i + batchSize);

    await Promise.all(
      batch.map(async (subscriber) => {
        try {
          // Build unsubscribe URL using token
          const unsubscribeUrl = subscriber.unsubscribe_token
            ? `${baseUrl}/api/email/unsubscribe?token=${subscriber.unsubscribe_token}`
            : `${baseUrl}/api/email/unsubscribe?email=${encodeURIComponent(subscriber.email)}`;

          const { subject, html } = buildWeeklyPicksEmail({
            picks,
            weekStart,
            unsubscribeUrl,
          });

          const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${resendApiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: fromEmail,
              to: subscriber.email,
              subject,
              html,
            }),
          });

          if (res.ok) {
            sent++;
          } else {
            const errData = await res.json();
            errors.push(`${subscriber.email}: ${errData.message || 'Send failed'}`);
            failed++;
          }
        } catch (err) {
          errors.push(`${subscriber.email}: ${err instanceof Error ? err.message : 'Unknown error'}`);
          failed++;
        }
      })
    );

    // Small delay between batches to avoid rate limits
    if (i + batchSize < subscribers.length) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  return { sent, failed, errors };
}
