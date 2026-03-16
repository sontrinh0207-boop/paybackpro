/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import StockSearch from '@/components/StockSearch';
import StockCard from '@/components/StockCard';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import type { StockAnalysis } from '@/lib/types';

const POPULAR_STOCKS = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'NVDA', 'BRK-B', 'JPM'];

export default function Home() {
  const [topPicks, setTopPicks] = useState<StockAnalysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTopPicks = async () => {
      try {
        const res = await fetch('/api/stock/top-picks');
        const data = await res.json();
        if (res.ok) {
          setTopPicks(data.stocks || []);
        } else {
          setError(data.error || 'Failed to load');
        }
      } catch (e) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };

    fetchTopPicks();
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-3xl mx-auto px-4 py-12">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold mb-3">
              <span className="text-[#00D64F]">Pick</span>Stocks
            </h1>
            <p className="text-gray-400 text-lg">
              Billionaire-grade stock analysis in seconds
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <StockSearch autoFocus />
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-2 justify-center">
              {POPULAR_STOCKS.map((symbol) => (
                <Link
                  key={symbol}
                  href={`/stock/${symbol}`}
                  className="px-4 py-2 bg-[#1C1C1E] hover:bg-[#2C2C2E] rounded-full text-sm font-medium transition-colors"
                >
                  {symbol}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Top Picks */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Top Picks</h2>
              <span className="text-gray-500 text-sm">Ranked by PickStocks Score</span>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="h-32 bg-[#111111] rounded-2xl animate-pulse"
                  />
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12 text-red-500">
                {error}
              </div>
            ) : topPicks.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No stocks meet quality criteria right now.
              </div>
            ) : (
              <div className="space-y-4">
                {topPicks.map((stock, index) => (
                  <StockCard key={stock.symbol} stock={stock} rank={index + 1} />
                ))}
              </div>
            )}
          </motion.section>

        </div>
      </main>

      <Footer />
    </>
  );
}
