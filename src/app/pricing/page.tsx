/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Zap, Crown, Gem, ArrowRight, ChevronDown } from 'lucide-react';
import { TIERS, TierName } from '@/lib/tiers';

function PricingContent() {
  const [interval, setInterval] = useState<'monthly' | 'yearly'>('yearly');
  const [loading, setLoading] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleCheckout = async (tier: TierName) => {
    // Check auth FIRST before calling checkout API
    const { createClient } = await import('@/lib/supabase/client');
    const supabase = createClient();

    if (!supabase) {
      // Supabase not configured, redirect to login
      window.location.href = `/login?next=/pricing&plan=${tier}`;
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Redirect to login instead of showing alert
      window.location.href = `/login?next=/pricing&plan=${tier}`;
      return;
    }

    setLoading(tier);

    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier, interval }),
      });

      const data = await res.json();

      if (data.url && typeof window !== 'undefined') {
        window.location.href = data.url;
      } else if (data.error) {
        // Show error but don't use alert for auth errors (already handled above)
        console.error('Checkout error:', data.error);
        alert(data.error);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to start checkout. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  const tierIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    PRO: Zap,
    ELITE: Crown,
    WEALTH: Gem,
  };

  const faqs = [
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes! You can cancel your subscription at any time. You\'ll continue to have access until the end of your billing period.',
    },
    {
      question: 'Is there a free trial?',
      answer: 'We offer a 7-day money-back guarantee on all paid plans. If you\'re not satisfied, we\'ll refund your payment, no questions asked.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express) through our secure payment processor, Stripe.',
    },
    {
      question: 'How is the PickStocks Score calculated?',
      answer: 'Our score combines proven methodologies from Warren Buffett, Benjamin Graham, Peter Lynch, and Joel Greenblatt. It evaluates Value, Quality, Safety, and Growth factors to give you a comprehensive 0-100 score.',
    },
    {
      question: 'Can I upgrade or downgrade later?',
      answer: 'Absolutely! You can change your plan at any time. Upgrades take effect immediately, and downgrades will apply at the start of your next billing cycle.',
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="text-[#00D64F] hover:underline mb-4 inline-block">
            &larr; Back to App
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Invest Like a <span className="text-[#00D64F]">Billionaire</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Get institutional-grade stock analysis for less than the cost of one bad trade
          </motion.p>
        </div>

        {/* Interval Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex bg-[#1C1C1E] rounded-full p-1">
            <button
              onClick={() => setInterval('monthly')}
              className={`px-8 py-3 rounded-full font-medium transition-all ${
                interval === 'monthly'
                  ? 'bg-[#00D64F] text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setInterval('yearly')}
              className={`px-8 py-3 rounded-full font-medium transition-all ${
                interval === 'yearly'
                  ? 'bg-[#00D64F] text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-black/20 px-2 py-0.5 rounded-full">
                Save 35%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {(['PRO', 'ELITE', 'WEALTH'] as TierName[]).map((tierName, index) => {
            const tier = TIERS[tierName];
            const Icon = tierIcons[tierName];
            const price = interval === 'yearly'
              ? Math.round(tier.price.yearly / 12)
              : tier.price.monthly;

            return (
              <motion.div
                key={tierName}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`relative rounded-3xl p-8 ${
                  tier.popular
                    ? 'bg-gradient-to-b from-[#00D64F]/20 to-[#111] border-2 border-[#00D64F]'
                    : 'bg-[#111] border border-gray-800'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 bg-[#00D64F] text-black text-sm font-bold rounded-full">
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <Icon
                    className={`w-12 h-12 mx-auto mb-4 ${
                      tier.popular ? 'text-[#00D64F]' : 'text-gray-400'
                    }`}
                  />
                  <h2 className="text-2xl font-bold mb-2">{tier.displayName}</h2>
                  <div className="mb-2">
                    <span className="text-5xl font-bold">${price}</span>
                    <span className="text-gray-400">/month</span>
                  </div>
                  {interval === 'yearly' && (
                    <p className="text-sm text-gray-500">
                      Billed ${tier.price.yearly}/year
                    </p>
                  )}
                </div>

                <ul className="space-y-4 mb-8">
                  {tierName === 'PRO' && (
                    <>
                      <Feature text="Unlimited stock analyses" />
                      <Feature text="Full score breakdown" />
                      <Feature text="Billionaire metrics (Graham, Piotroski, Altman)" />
                      <Feature text="Key signals & explanations" />
                      <Feature text="3 watchlists (20 stocks each)" />
                      <Feature text="1-year price history" />
                      <Feature text="CSV export" />
                      <Feature text="Weekly top picks email" />
                    </>
                  )}
                  {tierName === 'ELITE' && (
                    <>
                      <Feature text="Everything in Pro" highlight />
                      <Feature text="Real-time score alerts" />
                      <Feature text="Portfolio analyzer" />
                      <Feature text="Sector screener" />
                      <Feature text="Billionaire moves feed (13F tracking)" />
                      <Feature text="Unlimited watchlists" />
                      <Feature text="5-year price history" />
                      <Feature text="Priority data refresh" />
                      <Feature text="Private Discord community" />
                    </>
                  )}
                  {tierName === 'WEALTH' && (
                    <>
                      <Feature text="Everything in Elite" highlight />
                      <Feature text="AI portfolio builder" />
                      <Feature text="Personalized weekly briefing" />
                      <Feature text="API access" />
                      <Feature text="Quarterly strategy call (30 min)" />
                      <Feature text="Tax-loss harvesting alerts" />
                      <Feature text="Options opportunity scanner" />
                      <Feature text="White-glove onboarding" />
                      <Feature text="Priority support" />
                    </>
                  )}
                </ul>

                <button
                  onClick={() => handleCheckout(tierName)}
                  disabled={loading !== null}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 ${
                    tier.popular
                      ? 'bg-[#00D64F] text-black hover:bg-[#00FF5F]'
                      : 'bg-white text-black hover:bg-gray-200'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {loading === tierName ? (
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Get Started
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-[#111] rounded-3xl p-8 mb-16"
        >
          <h2 className="text-2xl font-bold text-center mb-8">
            Compare to Alternatives
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-4 px-4">Service</th>
                  <th className="text-right py-4 px-4">Annual Cost</th>
                  <th className="text-right py-4 px-4">What You Get</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-4">Bloomberg Terminal</td>
                  <td className="text-right py-4 px-4 text-gray-400">$24,000</td>
                  <td className="text-right py-4 px-4 text-gray-400">
                    Professional data
                  </td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-4">Financial Advisor (1% AUM)</td>
                  <td className="text-right py-4 px-4 text-gray-400">$1,000+</td>
                  <td className="text-right py-4 px-4 text-gray-400">
                    Generic advice
                  </td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-4">Morningstar Premium</td>
                  <td className="text-right py-4 px-4 text-gray-400">$249</td>
                  <td className="text-right py-4 px-4 text-gray-400">
                    Basic ratings
                  </td>
                </tr>
                <tr className="bg-[#00D64F]/10">
                  <td className="py-4 px-4 font-bold text-[#00D64F]">
                    PickStocks Elite
                  </td>
                  <td className="text-right py-4 px-4 font-bold text-[#00D64F]">
                    $948
                  </td>
                  <td className="text-right py-4 px-4 text-[#00D64F]">
                    Billionaire methodology + AI
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-2xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-800 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[#111] transition-colors"
                >
                  <span className="font-medium">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-4 text-gray-400"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500">
            Secure payment via Stripe - 256-bit SSL encryption - 7-day money-back guarantee
          </p>
        </motion.div>
      </div>
    </main>
  );
}

function Feature({ text, highlight }: { text: string; highlight?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <Check
        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
          highlight ? 'text-[#00D64F]' : 'text-gray-400'
        }`}
      />
      <span className={highlight ? 'text-[#00D64F] font-medium' : 'text-gray-300'}>
        {text}
      </span>
    </li>
  );
}

export default function PricingPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-black text-white flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-[#00D64F] border-t-transparent rounded-full animate-spin" />
        </main>
      }
    >
      <PricingContent />
    </Suspense>
  );
}
