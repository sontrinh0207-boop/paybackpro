module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/lib/email/weekly-picks-template.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */ __turbopack_context__.s([
    "buildWeeklyPicksEmail",
    ()=>buildWeeklyPicksEmail
]);
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function getScoreColor(score) {
    if (score >= 70) return '#00D533';
    if (score >= 50) return '#FFD60A';
    return '#FF9500';
}
function buildWeeklyPicksEmail(data) {
    const subject = `Your 5 Undervalued Stocks This Week (${data.weekStart})`;
    const stockRows = data.picks.map((stock, index)=>`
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
    `).join('');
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
    return {
        subject,
        html
    };
}
}),
"[project]/src/lib/email/send-weekly-newsletter.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateUnsubscribeToken",
    ()=>generateUnsubscribeToken,
    "sendWeeklyNewsletter",
    ()=>sendWeeklyNewsletter
]);
/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2f$weekly$2d$picks$2d$template$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/email/weekly-picks-template.ts [app-route] (ecmascript)");
;
;
;
function generateUnsubscribeToken() {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(32).toString('hex');
}
async function sendWeeklyNewsletter(picks, weekStart) {
    const errors = [];
    let sent = 0;
    let failed = 0;
    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
        return {
            sent: 0,
            failed: 0,
            errors: [
                'RESEND_API_KEY not configured'
            ]
        };
    }
    const supabaseUrl = ("TURBOPACK compile-time value", "https://ffqnvlywofqfiquybkrg.supabase.co");
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !supabaseServiceKey) {
        return {
            sent: 0,
            failed: 0,
            errors: [
                'Supabase not configured'
            ]
        };
    }
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(supabaseUrl, supabaseServiceKey);
    // Fetch active subscribers with unsubscribe tokens
    const { data: subscribers, error: fetchError } = await supabase.from('email_subscribers').select('email, unsubscribe_token').eq('is_active', true);
    if (fetchError) {
        return {
            sent: 0,
            failed: 0,
            errors: [
                fetchError.message
            ]
        };
    }
    if (!subscribers || subscribers.length === 0) {
        return {
            sent: 0,
            failed: 0,
            errors: [
                'No active subscribers'
            ]
        };
    }
    const baseUrl = ("TURBOPACK compile-time value", "https://www.pickstocks.io") || 'https://www.pickstocks.io';
    const fromEmail = process.env.ADMIN_NOTIFICATION_FROM || 'picks@pickstocks.io';
    // Send emails in batches of 10 to avoid rate limits
    const batchSize = 10;
    for(let i = 0; i < subscribers.length; i += batchSize){
        const batch = subscribers.slice(i, i + batchSize);
        await Promise.all(batch.map(async (subscriber)=>{
            try {
                // Build unsubscribe URL using token
                const unsubscribeUrl = subscriber.unsubscribe_token ? `${baseUrl}/api/email/unsubscribe?token=${subscriber.unsubscribe_token}` : `${baseUrl}/api/email/unsubscribe?email=${encodeURIComponent(subscriber.email)}`;
                const { subject, html } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2f$weekly$2d$picks$2d$template$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildWeeklyPicksEmail"])({
                    picks,
                    weekStart,
                    unsubscribeUrl
                });
                const res = await fetch('https://api.resend.com/emails', {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${resendApiKey}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        from: fromEmail,
                        to: subscriber.email,
                        subject,
                        html
                    })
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
        }));
        // Small delay between batches to avoid rate limits
        if (i + batchSize < subscribers.length) {
            await new Promise((resolve)=>setTimeout(resolve, 1000));
        }
    }
    return {
        sent,
        failed,
        errors
    };
}
}),
"[project]/src/app/api/email/subscribe/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2f$send$2d$weekly$2d$newsletter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/email/send-weekly-newsletter.ts [app-route] (ecmascript)");
;
;
;
// Rate limiting: simple in-memory store (resets on cold start)
const rateLimitStore = new Map();
const RATE_LIMIT = 5; // 5 requests per hour per IP
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
function checkRateLimit(ip) {
    const now = Date.now();
    const record = rateLimitStore.get(ip);
    if (!record || now > record.resetAt) {
        rateLimitStore.set(ip, {
            count: 1,
            resetAt: now + RATE_LIMIT_WINDOW
        });
        return true;
    }
    if (record.count >= RATE_LIMIT) {
        return false;
    }
    record.count++;
    return true;
}
function getClientIP(request) {
    const forwarded = request.headers.get('x-forwarded-for');
    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }
    return request.headers.get('x-real-ip') || 'unknown';
}
async function POST(request) {
    try {
        // Rate limiting
        const ip = getClientIP(request);
        if (!checkRateLimit(ip)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Too many requests. Please try again later.'
            }, {
                status: 429
            });
        }
        const body = await request.json();
        const { email } = body;
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Please enter a valid email address.'
            }, {
                status: 400
            });
        }
        const normalizedEmail = email.toLowerCase().trim();
        // Create Supabase admin client
        const supabaseUrl = ("TURBOPACK compile-time value", "https://ffqnvlywofqfiquybkrg.supabase.co");
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
        if (!supabaseUrl || !supabaseServiceKey) {
            console.error('[Email Subscribe] Missing Supabase configuration');
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Service temporarily unavailable.'
            }, {
                status: 500
            });
        }
        const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(supabaseUrl, supabaseServiceKey);
        // Generate unsubscribe token for this subscriber
        const unsubscribeToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2f$send$2d$weekly$2d$newsletter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateUnsubscribeToken"])();
        // Upsert email (insert or update if exists)
        const { error } = await supabase.from('email_subscribers').upsert({
            email: normalizedEmail,
            source: 'homepage_popup',
            subscribed_at: new Date().toISOString(),
            unsubscribed_at: null,
            is_active: true,
            unsubscribe_token: unsubscribeToken
        }, {
            onConflict: 'email'
        });
        if (error) {
            console.error('[Email Subscribe] Database error:', error);
            // Return success anyway to not leak information about existing emails
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true
        });
    } catch (error) {
        console.error('[Email Subscribe] Unexpected error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Something went wrong. Please try again.'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0f5bb2e8._.js.map