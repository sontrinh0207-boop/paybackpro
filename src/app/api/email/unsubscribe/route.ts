/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token');
  const email = request.nextUrl.searchParams.get('email');

  // Need either token or email
  if (!token && !email) {
    return htmlResponse('Invalid unsubscribe link', false);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    return htmlResponse('Server configuration error', false);
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  try {
    let query = supabase
      .from('email_subscribers')
      .update({
        is_active: false,
        unsubscribed_at: new Date().toISOString(),
      });

    // Prefer token-based unsubscribe (more secure)
    if (token) {
      query = query.eq('unsubscribe_token', token);
    } else if (email) {
      query = query.eq('email', email.toLowerCase().trim());
    }

    const { error } = await query;

    if (error) {
      console.error('[Unsubscribe] Database error:', error);
      return htmlResponse('Failed to unsubscribe. Please try again.', false);
    }

    return htmlResponse('You have been unsubscribed.', true);
  } catch (err) {
    console.error('[Unsubscribe] Error:', err);
    return htmlResponse('An error occurred. Please try again.', false);
  }
}

function htmlResponse(message: string, success: boolean): NextResponse {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.pickstocks.io';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${success ? 'Unsubscribed' : 'Error'} - PickStocks</title>
  <style>
    body {
      background: #000;
      color: #fff;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      margin: 0;
      padding: 20px;
    }
    .container {
      text-align: center;
      max-width: 400px;
    }
    h1 {
      color: #00D533;
      margin: 0 0 24px;
      font-size: 28px;
    }
    h1 span {
      color: #fff;
    }
    .icon {
      font-size: 48px;
      margin-bottom: 16px;
    }
    p {
      color: ${success ? '#fff' : '#ff6b6b'};
      font-size: 18px;
      margin: 0 0 8px;
    }
    .subtext {
      color: #888;
      font-size: 14px;
      margin-bottom: 24px;
    }
    a {
      display: inline-block;
      background: #00D533;
      color: #000;
      padding: 12px 24px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      transition: background 0.2s;
    }
    a:hover {
      background: #00FF5F;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Pick<span>Stocks</span></h1>
    <div class="icon">${success ? '&#x2709;' : '&#x26A0;'}</div>
    <p>${message}</p>
    ${success ? '<p class="subtext">You won\'t receive any more weekly picks.</p>' : ''}
    <a href="${baseUrl}">Return to PickStocks</a>
  </div>
</body>
</html>`;

  return new NextResponse(html, {
    headers: { 'Content-Type': 'text/html' },
  });
}
