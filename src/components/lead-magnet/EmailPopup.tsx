/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';

export default function EmailPopup() {
  const [showEmailPopup, setShowEmailPopup] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [email, setEmail] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [dismissed, setDismissed] = useState(false);

  // Check if user already interacted with the popup before
  useEffect(() => {
    try {
      const emailDone = localStorage.getItem('pickstocks_email_popup_done');
      if (emailDone === 'true') {
        setDismissed(true);
        return;
      }
    } catch {
      // localStorage not available
    }
  }, []);

  // Scroll listener - show email popup after user scrolls 40% of viewport height
  useEffect(() => {
    if (dismissed) return;

    let hasTriggered = false;

    const handleScroll = () => {
      if (hasTriggered) return;

      const scrollY = window.scrollY;
      const triggerPoint = window.innerHeight * 0.4; // 40% of viewport

      if (scrollY > triggerPoint) {
        hasTriggered = true;
        setShowEmailPopup(true);
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  // Handle email submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || submitStatus === 'loading') return;

    setSubmitStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/email/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong');
        setSubmitStatus('error');
        return;
      }

      setSubmitStatus('success');
      // Mark as done so popup never shows again
      try {
        localStorage.setItem('pickstocks_email_popup_done', 'true');
      } catch {
        // localStorage not available
      }

      // Auto-close after 3 seconds
      setTimeout(() => {
        setShowEmailPopup(false);
      }, 3000);
    } catch {
      setErrorMsg('Network error. Please try again.');
      setSubmitStatus('error');
    }
  };

  // Handle email popup dismissal - trigger disclaimer after 2 seconds
  const handleDismissEmail = useCallback(() => {
    setShowEmailPopup(false);
    // Mark email popup as done so it doesn't show again
    try {
      localStorage.setItem('pickstocks_email_popup_done', 'true');
    } catch {
      // localStorage not available
    }

    // Check if disclaimer was already accepted
    try {
      const disclaimerDone = localStorage.getItem('pickstocks_disclaimer_v2');
      if (disclaimerDone === 'accepted') return; // Don't show disclaimer again
    } catch {
      // localStorage not available
    }

    // Show disclaimer 2 seconds after email popup is closed
    setTimeout(() => {
      setShowDisclaimer(true);
    }, 2000);
  }, []);

  // Handle disclaimer acceptance
  const [disclaimerChecked, setDisclaimerChecked] = useState(false);
  const handleAcceptDisclaimer = () => {
    try {
      localStorage.setItem('pickstocks_disclaimer_v2', 'accepted');
    } catch {
      // localStorage not available
    }
    setShowDisclaimer(false);
  };

  // Don't render anything if both are dismissed
  if (dismissed && !showDisclaimer) return null;

  return (
    <>
      {/* ===== EMAIL POPUP ===== */}
      {showEmailPopup && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm"
            onClick={handleDismissEmail}
            style={{ animation: 'popupFadeIn 0.3s ease-out' }}
          />

          {/* Popup */}
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            style={{ animation: 'popupFadeIn 0.3s ease-out' }}
          >
            <div
              className="bg-[#1C1C1E] border border-gray-700 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative"
              style={{ animation: 'popupScaleIn 0.3s ease-out' }}
            >
              {/* Close button */}
              <button
                onClick={handleDismissEmail}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {submitStatus === 'success' ? (
                /* ===== Success state ===== */
                <div className="text-center py-4">
                  <div className="text-4xl mb-3">&#x2709;&#xFE0F;</div>
                  <h3 className="text-white font-bold text-xl mb-2">You&apos;re in!</h3>
                  <p className="text-gray-300 text-sm">
                    Your first list of 5 undervalued stocks arrives Monday.
                  </p>
                </div>
              ) : (
                /* ===== Email form ===== */
                <>
                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <div className="w-14 h-14 bg-[#00D533]/15 rounded-full flex items-center justify-center">
                      <svg className="w-7 h-7 text-[#00D533]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                  </div>

                  {/* Headline */}
                  <h3 className="text-white font-bold text-xl sm:text-2xl text-center mb-2">
                    Get 5 Undervalued Stocks Every Week
                  </h3>
                  <p className="text-gray-400 text-sm text-center mb-6">
                    Our algorithm picks the top-scoring stocks every Monday.<br />
                    Free forever. No spam. Unsubscribe anytime.
                  </p>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (submitStatus === 'error') {
                          setSubmitStatus('idle');
                          setErrorMsg('');
                        }
                      }}
                      placeholder="Enter your email"
                      required
                      autoFocus
                      className="w-full bg-[#2C2C2E] border border-gray-600 text-white rounded-xl px-4 py-3.5 text-base placeholder-gray-500 focus:outline-none focus:border-[#00D533] focus:ring-1 focus:ring-[#00D533] transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={submitStatus === 'loading'}
                      className="w-full bg-[#00D533] text-black font-semibold rounded-xl px-6 py-3.5 text-base hover:bg-[#00FF5F] transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {submitStatus === 'loading' ? 'Joining...' : 'Get Free Weekly Picks'}
                    </button>
                  </form>

                  {/* Error */}
                  {submitStatus === 'error' && (
                    <p className="text-red-400 text-sm text-center mt-2">{errorMsg}</p>
                  )}

                  {/* Social proof */}
                  <p className="text-gray-500 text-xs text-center mt-4">
                    Join 2,400+ investors already getting weekly picks
                  </p>
                </>
              )}
            </div>
          </div>
        </>
      )}

      {/* ===== DISCLAIMER POPUP (shows after email popup is dismissed) ===== */}
      {showDisclaimer && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm"
            style={{ animation: 'popupFadeIn 0.3s ease-out' }}
          />

          {/* Popup */}
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            style={{ animation: 'popupFadeIn 0.3s ease-out' }}
          >
            <div
              className="bg-[#1C1C1E] border border-gray-700 rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl"
              style={{ animation: 'popupScaleIn 0.3s ease-out' }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">&#x26A0;&#xFE0F;</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Important Notice</h2>
                  <p className="text-gray-400 text-sm">Please read before continuing</p>
                </div>
              </div>

              {/* Content */}
              <div className="text-gray-300 text-sm space-y-3 mb-6">
                <p>
                  <strong className="text-white">PickStocks.io is an educational tool</strong> that
                  analyzes stocks using historical financial data and mathematical formulas
                  (Graham Number, Piotroski F-Score, etc.).
                </p>
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                  <p className="text-red-400 font-semibold text-xs mb-1">THIS IS NOT INVESTMENT ADVICE</p>
                  <p className="text-red-300 text-xs">
                    The scores and analysis should NOT be construed as recommendations to buy,
                    sell, or hold any securities. We are NOT registered investment advisors.
                  </p>
                </div>
                <p className="text-xs text-gray-400">
                  Past performance does not guarantee future results. Always consult a
                  licensed financial professional before making investment decisions.
                </p>
              </div>

              {/* Checkbox */}
              <label className="flex items-start gap-3 cursor-pointer mb-5 p-3 rounded-xl hover:bg-white/5 transition-colors">
                <input
                  type="checkbox"
                  checked={disclaimerChecked}
                  onChange={(e) => setDisclaimerChecked(e.target.checked)}
                  className="mt-0.5 w-5 h-5 rounded border-gray-600 bg-transparent accent-[#00D533]"
                />
                <span className="text-sm text-gray-300">
                  I understand this is educational analysis only, not investment advice.
                </span>
              </label>

              {/* Button */}
              <button
                onClick={handleAcceptDisclaimer}
                disabled={!disclaimerChecked}
                className={`w-full py-3 rounded-xl font-semibold text-base transition-all duration-200 ${
                  disclaimerChecked
                    ? 'bg-[#00D533] text-black hover:bg-[#00FF5F] cursor-pointer'
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                }`}
              >
                Continue to PickStocks
              </button>
            </div>
          </div>
        </>
      )}

      {/* ===== SHARED ANIMATIONS ===== */}
      <style jsx global>{`
        @keyframes popupFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popupScaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </>
  );
}
