/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

export interface WeeklyPickData {
  symbol: string;
  name: string;
  score: number;
  price: number;
  indicator: string;
}

export interface WeeklyPicksEmailData {
  picks: WeeklyPickData[];
  weekStart: string;
  unsubscribeUrl: string;
}

function escapeHtml(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getScoreColor(score: number): string {
  if (score >= 70) return '#00D533';
  if (score >= 50) return '#FFD60A';
  return '#FF9500';
}

export function buildWeeklyPicksEmail(data: WeeklyPicksEmailData): { subject: string; html: string } {
  const subject = `Your 5 Undervalued Stocks This Week (${data.weekStart})`;

  const stockRows = data.picks
    .map(
      (stock, index) => `
      <tr style="border-bottom: 1px solid #2C2C2E;">
        <td style="padding: 16px; color: #00D533; font-size: 20px; font-weight: bold;">#${index + 1}</td>
        <td style="padding: 16px;">
          <div style="color: white; font-weight: bold; font-size: 16px;">${escapeHtml(stock.symbol)}</div>
          <div style="color: #8E8E93; font-size: 12px;">${escapeHtml(stock.name)}</div>
        </td>
        <td style="padding: 16px; text-align: right;">
          <div style="background: ${getScoreColor(stock.score)}; color: black; font-weight: bold; padding: 6px 14px; border-radius: 8px; display: inline-block; font-size: 18px;">
            ${stock.score}
          </div>
        </td>
        <td style="padding: 16px; text-align: right;">
          <div style="color: white;">$${stock.price.toFixed(2)}</div>
          <div style="color: ${stock.indicator === 'Undervalued' ? '#22c55e' : '#8E8E93'}; font-size: 12px;">${escapeHtml(stock.indicator)}</div>
        </td>
      </tr>
    `
    )
    .join('');

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PickStocks Weekly Picks</title>
</head>
<body style="margin: 0; padding: 0; background-color: #000000; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 32px 16px;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 32px;">
      <h1 style="color: #00D533; margin: 0; font-size: 28px;">
        Pick<span style="color: white;">Stocks</span>
      </h1>
      <p style="color: #8E8E93; margin: 8px 0 0; font-size: 14px;">
        Weekly Picks - ${escapeHtml(data.weekStart)}
      </p>
    </div>

    <!-- Headline -->
    <h2 style="color: white; text-align: center; font-size: 22px; margin-bottom: 24px;">
      Your 5 Undervalued Stocks This Week
    </h2>

    <!-- Stock table -->
    <table style="width: 100%; border-collapse: collapse; background: #1C1C1E; border-radius: 12px; overflow: hidden;">
      ${stockRows}
    </table>

    <!-- CTA -->
    <div style="text-align: center; margin-top: 24px;">
      <a href="https://www.pickstocks.io" style="display: inline-block; background: #00D533; color: black; font-weight: bold; padding: 14px 32px; border-radius: 12px; text-decoration: none; font-size: 16px;">
        View Full Analysis
      </a>
    </div>

    <!-- Disclaimer -->
    <p style="color: #555; font-size: 11px; text-align: center; margin-top: 32px; line-height: 1.5;">
      This is for educational purposes only, not investment advice. Past performance does not guarantee future results.
      Always consult a financial professional before investing.
    </p>

    <!-- Unsubscribe -->
    <p style="color: #555; font-size: 11px; text-align: center; margin-top: 8px;">
      <a href="${escapeHtml(data.unsubscribeUrl)}" style="color: #555; text-decoration: underline;">
        Unsubscribe
      </a>
    </p>
  </div>
</body>
</html>
  `.trim();

  return { subject, html };
}
