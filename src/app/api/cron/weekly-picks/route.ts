/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

import { NextResponse } from 'next/server';
import { getTopPicks } from '@/lib/stock-service';
import { createClient } from '@supabase/supabase-js';
import { sendWeeklyNewsletter } from '@/lib/email/send-weekly-newsletter';

/**
 * Weekly Picks Cron Job
 * Runs every Monday at 11:00 UTC (6:00 AM EST) via Vercel Cron
 *
 * - Fetches top 5 stocks using the existing scoring algorithm
 * - Stores results in weekly_picks table for history (optional)
 * - Future: Sends emails to all active subscribers
 */
export async function GET(request: Request) {
  // Verify Vercel cron secret (required for security)
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret) {
    console.error('[Weekly Picks Cron] CRON_SECRET not configured');
    return NextResponse.json(
      { error: 'Cron not configured' },
      { status: 500 }
    );
  }

  if (authHeader !== `Bearer ${cronSecret}`) {
    console.warn('[Weekly Picks Cron] Unauthorized access attempt');
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    console.log('[Weekly Picks Cron] Starting weekly picks generation...');

    // Fetch top 5 picks using existing scoring algorithm
    const allPicks = await getTopPicks(10);
    const topPicks = allPicks.slice(0, 5);

    if (topPicks.length === 0) {
      console.warn('[Weekly Picks Cron] No picks available');
      return NextResponse.json({
        success: true,
        message: 'No picks available this week',
        picks: [],
      });
    }

    // Get week start date (Monday)
    const weekStart = getMonday(new Date()).toISOString().split('T')[0];

    // Optional: Store picks in database for history
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseServiceKey) {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);

      // Create weekly_picks table if it doesn't exist (handled by migration)
      // Store the picks for this week
      const { error } = await supabase.from('weekly_picks').upsert(
        {
          week_start: weekStart,
          picks: topPicks.map((p) => ({
            symbol: p.symbol,
            name: p.name,
            score: p.score.total,
            price: p.price,
            indicator: p.indicator,
          })),
          generated_at: new Date().toISOString(),
        },
        { onConflict: 'week_start' }
      );

      if (error) {
        console.error('[Weekly Picks Cron] Failed to store picks:', error);
        // Continue anyway - storing is optional
      } else {
        console.log('[Weekly Picks Cron] Picks stored successfully');
      }
    }

    // Log results
    console.log('[Weekly Picks Cron] Generated picks:', topPicks.map((p) => `${p.symbol}: ${p.score.total}`));

    // Send weekly newsletter to all active subscribers
    const emailPicks = topPicks.map((p) => ({
      symbol: p.symbol,
      name: p.name,
      score: p.score.total,
      price: p.price,
      indicator: p.indicator,
    }));

    const emailResult = await sendWeeklyNewsletter(emailPicks, weekStart);
    console.log('[Weekly Picks Cron] Newsletter sent:', {
      sent: emailResult.sent,
      failed: emailResult.failed,
    });

    if (emailResult.errors.length > 0) {
      console.warn('[Weekly Picks Cron] Newsletter errors:', emailResult.errors.slice(0, 5));
    }

    return NextResponse.json({
      success: true,
      message: 'Weekly picks generated and newsletter sent',
      weekStart,
      count: topPicks.length,
      picks: topPicks.map((p) => ({
        symbol: p.symbol,
        name: p.name,
        score: p.score.total,
      })),
      newsletter: {
        sent: emailResult.sent,
        failed: emailResult.failed,
        errors: emailResult.errors.slice(0, 5),
      },
    });
  } catch (error) {
    console.error('[Weekly Picks Cron] Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate weekly picks' },
      { status: 500 }
    );
  }
}

/**
 * Get the Monday of the current week
 */
function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}
