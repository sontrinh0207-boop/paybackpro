module.exports = [
"[project]/src/lib/supabase/server.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createClient",
    ()=>createClient
]);
/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/index.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/createServerClient.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
;
;
async function createClient() {
    const supabaseUrl = ("TURBOPACK compile-time value", "https://ffqnvlywofqfiquybkrg.supabase.co");
    const supabaseAnonKey = ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmcW52bHl3b2ZxZmlxdXlia3JnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1Mjk5OTgsImV4cCI6MjA4MjEwNTk5OH0.lA2HOGLpeAUzbwEjcTWfLlojbY9odIlyV69ZUhsuO88");
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createServerClient"])(supabaseUrl, supabaseAnonKey, {
        cookies: {
            getAll () {
                return cookieStore.getAll();
            },
            setAll (cookiesToSet) {
                try {
                    cookiesToSet.forEach(({ name, value, options })=>cookieStore.set(name, value, options));
                } catch  {
                // The `setAll` method was called from a Server Component.
                // This can be ignored if you have middleware refreshing sessions.
                }
            }
        }
    });
}
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[project]/src/lib/admin/config.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */ /**
 * Admin security configuration
 */ // Admin route prefix - the secret URL path for accessing the real admin panel
__turbopack_context__.s([
    "ADMIN_ROUTE_PREFIX",
    ()=>ADMIN_ROUTE_PREFIX,
    "BOT_PATTERNS",
    ()=>BOT_PATTERNS,
    "EMAIL_CONFIG",
    ()=>EMAIL_CONFIG,
    "LOCKOUT_CONFIG",
    ()=>LOCKOUT_CONFIG,
    "NOTIFICATION_THROTTLE",
    ()=>NOTIFICATION_THROTTLE,
    "TOTP_CONFIG",
    ()=>TOTP_CONFIG,
    "detectBot",
    ()=>detectBot,
    "extractSafeHeaders",
    ()=>extractSafeHeaders,
    "getClientIP",
    ()=>getClientIP
]);
const ADMIN_ROUTE_PREFIX = process.env.ADMIN_ROUTE_PREFIX || '/internal/ops-portal';
const TOTP_CONFIG = {
    issuer: 'PickStocks',
    algorithm: 'SHA1',
    digits: 6,
    period: 30
};
const LOCKOUT_CONFIG = {
    maxFailedAttempts: 3,
    lockoutDurationMinutes: 30
};
const NOTIFICATION_THROTTLE = {
    // Max honeypot emails per IP per hour
    maxHoneypotPerIpPerHour: 1,
    // Max total honeypot emails per hour
    maxHoneypotTotalPerHour: 5
};
const EMAIL_CONFIG = {
    from: process.env.ADMIN_NOTIFICATION_FROM || 'admin@pickstocks.io',
    replyTo: process.env.ADMIN_NOTIFICATION_REPLY_TO || 'support@pickstocks.io'
};
const BOT_PATTERNS = [
    /bot/i,
    /crawler/i,
    /spider/i,
    /scan/i,
    /nikto/i,
    /sqlmap/i,
    /nmap/i,
    /masscan/i,
    /curl/i,
    /wget/i,
    /python-requests/i,
    /go-http/i,
    /java\//i,
    /apache-httpclient/i,
    /zgrab/i,
    /nuclei/i,
    /gobuster/i,
    /dirbuster/i,
    /burp/i
];
function detectBot(userAgent) {
    if (!userAgent) return true; // No user agent is suspicious
    return BOT_PATTERNS.some((pattern)=>pattern.test(userAgent));
}
function extractSafeHeaders(headers) {
    const safe = {};
    const allowedHeaders = [
        'accept',
        'accept-language',
        'accept-encoding',
        'connection',
        'host',
        'origin',
        'referer',
        'sec-ch-ua',
        'sec-ch-ua-mobile',
        'sec-ch-ua-platform',
        'sec-fetch-dest',
        'sec-fetch-mode',
        'sec-fetch-site',
        'user-agent'
    ];
    allowedHeaders.forEach((h)=>{
        const value = headers.get(h);
        if (value) safe[h] = value;
    });
    return safe;
}
function getClientIP(request) {
    const forwarded = request.headers.get('x-forwarded-for');
    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }
    const realIP = request.headers.get('x-real-ip');
    if (realIP) {
        return realIP.trim();
    }
    return 'unknown';
}
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/lib/admin/security.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SESSION_CONFIG",
    ()=>SESSION_CONFIG,
    "calculateRefreshedExpiry",
    ()=>calculateRefreshedExpiry,
    "calculateSessionExpiry",
    ()=>calculateSessionExpiry,
    "compareIPs",
    ()=>compareIPs,
    "decryptSecret",
    ()=>decryptSecret,
    "encryptSecret",
    ()=>encryptSecret,
    "generateBackupCodes",
    ()=>generateBackupCodes,
    "generateSessionToken",
    ()=>generateSessionToken,
    "getLockoutRemainingMinutes",
    ()=>getLockoutRemainingMinutes,
    "hashBackupCode",
    ()=>hashBackupCode,
    "hashBackupCodes",
    ()=>hashBackupCodes,
    "hashSessionToken",
    ()=>hashSessionToken,
    "isAccountLocked",
    ()=>isAccountLocked,
    "verifyBackupCode",
    ()=>verifyBackupCode
]);
/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */ /**
 * Admin Security Module
 * Handles encryption, backup codes, and session token generation
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
;
// ============================================
// ENCRYPTION (AES-256-GCM)
// ============================================
const ENCRYPTION_ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12; // 96 bits for GCM
const AUTH_TAG_LENGTH = 16; // 128 bits
/**
 * Get the encryption key from environment variable
 * Must be a 64-character hex string (32 bytes)
 */ function getEncryptionKey() {
    const keyHex = process.env.ADMIN_ENCRYPTION_KEY;
    if (!keyHex) {
        throw new Error('ADMIN_ENCRYPTION_KEY environment variable is not set');
    }
    if (keyHex.length !== 64) {
        throw new Error('ADMIN_ENCRYPTION_KEY must be a 64-character hex string (32 bytes)');
    }
    return Buffer.from(keyHex, 'hex');
}
function encryptSecret(plaintext) {
    const key = getEncryptionKey();
    const iv = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(IV_LENGTH);
    const cipher = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createCipheriv(ENCRYPTION_ALGORITHM, key, iv, {
        authTagLength: AUTH_TAG_LENGTH
    });
    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag();
    // Format: iv:authTag:ciphertext
    return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted}`;
}
function decryptSecret(encryptedData) {
    const key = getEncryptionKey();
    const parts = encryptedData.split(':');
    if (parts.length !== 3) {
        throw new Error('Invalid encrypted data format');
    }
    const [ivHex, authTagHex, ciphertext] = parts;
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');
    const decipher = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createDecipheriv(ENCRYPTION_ALGORITHM, key, iv, {
        authTagLength: AUTH_TAG_LENGTH
    });
    decipher.setAuthTag(authTag);
    let decrypted = decipher.update(ciphertext, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}
// ============================================
// BACKUP CODES
// ============================================
const BACKUP_CODE_LENGTH = 8;
const BACKUP_CODE_COUNT = 10;
const BACKUP_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Exclude confusing chars (0, O, 1, I)
/**
 * Generate a single random backup code
 */ function generateSingleBackupCode() {
    let code = '';
    for(let i = 0; i < BACKUP_CODE_LENGTH; i++){
        const randomIndex = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomInt(0, BACKUP_CODE_CHARS.length);
        code += BACKUP_CODE_CHARS[randomIndex];
    }
    return code;
}
function generateBackupCodes() {
    const codes = [];
    const usedCodes = new Set();
    while(codes.length < BACKUP_CODE_COUNT){
        const code = generateSingleBackupCode();
        if (!usedCodes.has(code)) {
            usedCodes.add(code);
            codes.push(code);
        }
    }
    return codes;
}
function hashBackupCode(code) {
    // Normalize: uppercase and remove any spaces/dashes
    const normalized = code.toUpperCase().replace(/[\s-]/g, '');
    return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHash('sha256').update(normalized).digest('hex');
}
function hashBackupCodes(codes) {
    return codes.map(hashBackupCode);
}
function verifyBackupCode(code, storedHashes) {
    const codeHash = hashBackupCode(code);
    const hashIndex = storedHashes.indexOf(codeHash);
    if (hashIndex === -1) {
        return {
            valid: false,
            remainingHashes: storedHashes
        };
    }
    // Remove the used hash
    const remainingHashes = [
        ...storedHashes.slice(0, hashIndex),
        ...storedHashes.slice(hashIndex + 1)
    ];
    return {
        valid: true,
        remainingHashes
    };
}
// ============================================
// SESSION TOKENS
// ============================================
const SESSION_TOKEN_LENGTH = 32; // 256 bits
function generateSessionToken() {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(SESSION_TOKEN_LENGTH).toString('hex');
}
function hashSessionToken(token) {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHash('sha256').update(token).digest('hex');
}
const SESSION_CONFIG = {
    cookieName: '__pickstocks_admin_session',
    inactivityTimeoutMinutes: 120,
    maxLifetimeHours: 8,
    secureCookie: ("TURBOPACK compile-time value", "development") === 'production'
};
function calculateSessionExpiry() {
    const now = new Date();
    // Inactivity timeout (refreshed on each request)
    const expiresAt = new Date(now.getTime() + SESSION_CONFIG.inactivityTimeoutMinutes * 60 * 1000);
    // Max lifetime (never extended)
    const maxLifetimeAt = new Date(now.getTime() + SESSION_CONFIG.maxLifetimeHours * 60 * 60 * 1000);
    return {
        expiresAt,
        maxLifetimeAt
    };
}
function calculateRefreshedExpiry(maxLifetimeAt) {
    const now = new Date();
    const newExpiry = new Date(now.getTime() + SESSION_CONFIG.inactivityTimeoutMinutes * 60 * 1000);
    // Don't extend beyond max lifetime
    return newExpiry < maxLifetimeAt ? newExpiry : maxLifetimeAt;
}
function compareIPs(sessionIP, requestIP) {
    return sessionIP === requestIP;
}
function isAccountLocked(lockedUntil) {
    if (!lockedUntil) return false;
    return new Date(lockedUntil) > new Date();
}
function getLockoutRemainingMinutes(lockedUntil) {
    if (!lockedUntil) return 0;
    const lockTime = new Date(lockedUntil);
    const now = new Date();
    if (lockTime <= now) return 0;
    return Math.ceil((lockTime.getTime() - now.getTime()) / 60000);
}
}),
"[project]/src/lib/admin/auth.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createAdminUser",
    ()=>createAdminUser,
    "deleteAdminUser",
    ()=>deleteAdminUser,
    "generateAndSaveBackupCodes",
    ()=>generateAndSaveBackupCodes,
    "generateTOTPSecret",
    ()=>generateTOTPSecret,
    "getAdminById",
    ()=>getAdminById,
    "getAdminCount",
    ()=>getAdminCount,
    "getAdminUser",
    ()=>getAdminUser,
    "getAllAdminUsers",
    ()=>getAllAdminUsers,
    "getRemainingBackupCodesCount",
    ()=>getRemainingBackupCodesCount,
    "getTOTPSecretDecrypted",
    ()=>getTOTPSecretDecrypted,
    "getUnlockTimeRemaining",
    ()=>getUnlockTimeRemaining,
    "isAdminLocked",
    ()=>isAdminLocked,
    "isIPAllowed",
    ()=>isIPAllowed,
    "lockAdminAccount",
    ()=>lockAdminAccount,
    "logAdminAction",
    ()=>logAdminAction,
    "markTOTPVerified",
    ()=>markTOTPVerified,
    "recordFailedAttempt",
    ()=>recordFailedAttempt,
    "resetAdminTOTP",
    ()=>resetAdminTOTP,
    "resetFailedAttempts",
    ()=>resetFailedAttempts,
    "saveTOTPSecret",
    ()=>saveTOTPSecret,
    "saveTOTPSecretEncrypted",
    ()=>saveTOTPSecretEncrypted,
    "unlockAdminAccount",
    ()=>unlockAdminAccount,
    "updateAdminRole",
    ()=>updateAdminRole,
    "verifyAndUseBackupCode",
    ()=>verifyAndUseBackupCode,
    "verifyTOTP",
    ()=>verifyTOTP,
    "verifyTOTPForAdmin",
    ()=>verifyTOTPForAdmin
]);
/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */ /**
 * Admin authentication utilities
 * Handles TOTP verification and admin session management
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$otpauth$2f$dist$2f$otpauth$2e$node$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/otpauth/dist/otpauth.node.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/admin/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/admin/security.ts [app-rsc] (ecmascript)");
;
;
;
;
// Initialize Supabase admin client
function getSupabaseAdmin() {
    const url = ("TURBOPACK compile-time value", "https://ffqnvlywofqfiquybkrg.supabase.co");
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
        console.error('[AdminAuth] Supabase not configured');
        return null;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(url, key);
}
async function getAdminUser(userId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return null;
    try {
        const { data, error } = await supabase.from('admin_users').select('*').eq('user_id', userId).single();
        if (error || !data) {
            return null;
        }
        return data;
    } catch (error) {
        console.error('[AdminAuth] Error getting admin user:', error);
        return null;
    }
}
async function getAdminById(adminId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return null;
    try {
        const { data, error } = await supabase.from('admin_users').select('*').eq('id', adminId).single();
        if (error || !data) {
            return null;
        }
        return data;
    } catch (error) {
        console.error('[AdminAuth] Error getting admin by ID:', error);
        return null;
    }
}
function isAdminLocked(admin) {
    if (!admin.locked_until) return false;
    const lockUntil = new Date(admin.locked_until);
    return lockUntil > new Date();
}
function getUnlockTimeRemaining(admin) {
    if (!admin.locked_until) return 0;
    const lockUntil = new Date(admin.locked_until);
    const now = new Date();
    if (lockUntil <= now) return 0;
    return Math.ceil((lockUntil.getTime() - now.getTime()) / 60000);
}
function generateTOTPSecret(email) {
    const totp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$otpauth$2f$dist$2f$otpauth$2e$node$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP"]({
        issuer: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP_CONFIG"].issuer,
        label: email,
        algorithm: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP_CONFIG"].algorithm,
        digits: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP_CONFIG"].digits,
        period: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP_CONFIG"].period,
        secret: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$otpauth$2f$dist$2f$otpauth$2e$node$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Secret"]({
            size: 20
        })
    });
    const uri = totp.toString();
    // Generate QR code URL using Google Charts API (simple, no library needed)
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(uri)}`;
    return {
        secret: totp.secret.base32,
        uri,
        qrCodeUrl
    };
}
function verifyTOTP(secret, code) {
    try {
        const totp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$otpauth$2f$dist$2f$otpauth$2e$node$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP"]({
            issuer: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP_CONFIG"].issuer,
            label: 'admin',
            algorithm: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP_CONFIG"].algorithm,
            digits: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP_CONFIG"].digits,
            period: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOTP_CONFIG"].period,
            secret: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$otpauth$2f$dist$2f$otpauth$2e$node$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Secret"].fromBase32(secret)
        });
        // Allow 1 step drift (30 seconds in each direction)
        const delta = totp.validate({
            token: code,
            window: 1
        });
        return delta !== null;
    } catch (error) {
        console.error('[AdminAuth] TOTP verification error:', error);
        return false;
    }
}
async function recordFailedAttempt(adminId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
        return {
            attemptCount: 0,
            isLocked: false,
            lockedUntil: null
        };
    }
    try {
        // Get current attempt count
        const { data: admin } = await supabase.from('admin_users').select('failed_totp_attempts').eq('id', adminId).single();
        const newAttemptCount = (admin?.failed_totp_attempts || 0) + 1;
        const shouldLock = newAttemptCount >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LOCKOUT_CONFIG"].maxFailedAttempts;
        const lockedUntil = shouldLock ? new Date(Date.now() + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LOCKOUT_CONFIG"].lockoutDurationMinutes * 60 * 1000) : null;
        // Update the admin record
        await supabase.from('admin_users').update({
            failed_totp_attempts: newAttemptCount,
            locked_until: lockedUntil?.toISOString() || null,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
        return {
            attemptCount: newAttemptCount,
            isLocked: shouldLock,
            lockedUntil
        };
    } catch (error) {
        console.error('[AdminAuth] Error recording failed attempt:', error);
        return {
            attemptCount: 0,
            isLocked: false,
            lockedUntil: null
        };
    }
}
async function resetFailedAttempts(adminId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return;
    try {
        await supabase.from('admin_users').update({
            failed_totp_attempts: 0,
            locked_until: null,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
    } catch (error) {
        console.error('[AdminAuth] Error resetting failed attempts:', error);
    }
}
async function lockAdminAccount(adminId, durationMinutes = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LOCKOUT_CONFIG"].lockoutDurationMinutes) {
    const supabase = getSupabaseAdmin();
    const lockedUntil = new Date(Date.now() + durationMinutes * 60 * 1000);
    if (!supabase) return lockedUntil;
    try {
        await supabase.from('admin_users').update({
            locked_until: lockedUntil.toISOString(),
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
    } catch (error) {
        console.error('[AdminAuth] Error locking account:', error);
    }
    return lockedUntil;
}
async function unlockAdminAccount(adminId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return;
    try {
        await supabase.from('admin_users').update({
            locked_until: null,
            failed_totp_attempts: 0,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
    } catch (error) {
        console.error('[AdminAuth] Error unlocking account:', error);
    }
}
async function saveTOTPSecret(adminId, secret) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return false;
    try {
        const { error } = await supabase.from('admin_users').update({
            totp_secret: secret,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
        return !error;
    } catch (error) {
        console.error('[AdminAuth] Error saving TOTP secret:', error);
        return false;
    }
}
async function markTOTPVerified(adminId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return false;
    try {
        const { error } = await supabase.from('admin_users').update({
            totp_verified: true,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
        return !error;
    } catch (error) {
        console.error('[AdminAuth] Error marking TOTP verified:', error);
        return false;
    }
}
function isIPAllowed(admin, ip) {
    // If no IP restrictions, allow all
    if (!admin.allowed_ips || admin.allowed_ips.length === 0) {
        return true;
    }
    return admin.allowed_ips.includes(ip);
}
async function logAdminAction(adminId, action, resourceType, resourceId, metadata, ip) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return;
    try {
        await supabase.from('admin_audit_log').insert({
            admin_user_id: adminId,
            action,
            resource_type: resourceType,
            resource_id: resourceId,
            metadata,
            ip_address: ip
        });
    } catch (error) {
        console.error('[AdminAuth] Error logging action:', error);
    }
}
async function saveTOTPSecretEncrypted(adminId, secret) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return false;
    try {
        const encryptedSecret = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["encryptSecret"])(secret);
        const { error } = await supabase.from('admin_users').update({
            totp_secret_encrypted: encryptedSecret,
            // Also store in legacy field for backward compatibility during migration
            totp_secret: secret,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
        return !error;
    } catch (error) {
        console.error('[AdminAuth] Error saving encrypted TOTP secret:', error);
        return false;
    }
}
function getTOTPSecretDecrypted(admin) {
    // Prefer encrypted secret if available
    if (admin.totp_secret_encrypted) {
        try {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["decryptSecret"])(admin.totp_secret_encrypted);
        } catch (error) {
            console.error('[AdminAuth] Error decrypting TOTP secret:', error);
            // Fall back to legacy unencrypted field
            return admin.totp_secret;
        }
    }
    // Fall back to legacy unencrypted field
    return admin.totp_secret;
}
function verifyTOTPForAdmin(admin, code) {
    const secret = getTOTPSecretDecrypted(admin);
    if (!secret) return false;
    return verifyTOTP(secret, code);
}
async function generateAndSaveBackupCodes(adminId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return null;
    try {
        // Generate new backup codes
        const codes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["generateBackupCodes"])();
        const hashedCodes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hashBackupCodes"])(codes);
        // Save hashed codes to database
        const { error } = await supabase.from('admin_users').update({
            backup_codes_hash: hashedCodes,
            backup_codes_used_count: 0,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
        if (error) {
            console.error('[AdminAuth] Error saving backup codes:', error);
            return null;
        }
        // Return plaintext codes (user must save these)
        return codes;
    } catch (error) {
        console.error('[AdminAuth] Error generating backup codes:', error);
        return null;
    }
}
async function verifyAndUseBackupCode(adminId, code) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return {
        valid: false,
        remainingCodes: 0
    };
    try {
        // Get current backup codes
        const { data: admin, error: fetchError } = await supabase.from('admin_users').select('backup_codes_hash, backup_codes_used_count').eq('id', adminId).single();
        if (fetchError || !admin) {
            return {
                valid: false,
                remainingCodes: 0
            };
        }
        const storedHashes = admin.backup_codes_hash || [];
        if (storedHashes.length === 0) {
            return {
                valid: false,
                remainingCodes: 0
            };
        }
        // Verify the backup code
        const { valid, remainingHashes } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyBackupCode"])(code, storedHashes);
        if (!valid) {
            return {
                valid: false,
                remainingCodes: storedHashes.length
            };
        }
        // Update database with remaining codes
        const { error: updateError } = await supabase.from('admin_users').update({
            backup_codes_hash: remainingHashes,
            backup_codes_used_count: (admin.backup_codes_used_count || 0) + 1,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
        if (updateError) {
            console.error('[AdminAuth] Error updating backup codes:', updateError);
            return {
                valid: false,
                remainingCodes: storedHashes.length
            };
        }
        return {
            valid: true,
            remainingCodes: remainingHashes.length
        };
    } catch (error) {
        console.error('[AdminAuth] Error verifying backup code:', error);
        return {
            valid: false,
            remainingCodes: 0
        };
    }
}
async function getRemainingBackupCodesCount(adminId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return 0;
    try {
        const { data, error } = await supabase.from('admin_users').select('backup_codes_hash').eq('id', adminId).single();
        if (error || !data) return 0;
        return data.backup_codes_hash?.length || 0;
    } catch (error) {
        console.error('[AdminAuth] Error getting backup codes count:', error);
        return 0;
    }
}
async function createAdminUser(userId, email, name, role) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return null;
    try {
        const { data, error } = await supabase.from('admin_users').insert({
            user_id: userId,
            email,
            name,
            display_name: name,
            role,
            totp_verified: false,
            failed_totp_attempts: 0,
            notify_on_login: true,
            notify_on_failed_attempt: true
        }).select().single();
        if (error) {
            console.error('[AdminAuth] Error creating admin user:', error);
            return null;
        }
        return data;
    } catch (error) {
        console.error('[AdminAuth] Error creating admin user:', error);
        return null;
    }
}
async function getAllAdminUsers() {
    const supabase = getSupabaseAdmin();
    if (!supabase) return [];
    try {
        const { data, error } = await supabase.from('admin_users').select('*').order('created_at', {
            ascending: true
        });
        if (error) {
            console.error('[AdminAuth] Error getting all admins:', error);
            return [];
        }
        return data;
    } catch (error) {
        console.error('[AdminAuth] Error getting all admins:', error);
        return [];
    }
}
async function getAdminCount() {
    const supabase = getSupabaseAdmin();
    if (!supabase) return 0;
    try {
        const { count, error } = await supabase.from('admin_users').select('*', {
            count: 'exact',
            head: true
        });
        if (error) return 0;
        return count || 0;
    } catch  {
        return 0;
    }
}
async function updateAdminRole(adminId, newRole) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return false;
    try {
        const { error } = await supabase.from('admin_users').update({
            role: newRole,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
        return !error;
    } catch (error) {
        console.error('[AdminAuth] Error updating admin role:', error);
        return false;
    }
}
async function deleteAdminUser(adminId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return false;
    try {
        const { error } = await supabase.from('admin_users').delete().eq('id', adminId);
        return !error;
    } catch (error) {
        console.error('[AdminAuth] Error deleting admin user:', error);
        return false;
    }
}
async function resetAdminTOTP(adminId) {
    const supabase = getSupabaseAdmin();
    if (!supabase) return false;
    try {
        const { error } = await supabase.from('admin_users').update({
            totp_secret: null,
            totp_secret_encrypted: null,
            totp_verified: false,
            backup_codes_hash: null,
            backup_codes_used_count: 0,
            updated_at: new Date().toISOString()
        }).eq('id', adminId);
        return !error;
    } catch (error) {
        console.error('[AdminAuth] Error resetting admin TOTP:', error);
        return false;
    }
}
}),
"[project]/src/components/admin/Sidebar.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sidebar",
    ()=>Sidebar
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Sidebar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Sidebar() from the server but Sidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/admin/Sidebar.tsx <module evaluation>", "Sidebar");
}),
"[project]/src/components/admin/Sidebar.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sidebar",
    ()=>Sidebar
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Sidebar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Sidebar() from the server but Sidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/admin/Sidebar.tsx", "Sidebar");
}),
"[project]/src/components/admin/Sidebar.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$Sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/src/components/admin/Sidebar.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$Sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/admin/Sidebar.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$Sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/admin/SessionTimer.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SessionTimer",
    ()=>SessionTimer
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const SessionTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call SessionTimer() from the server but SessionTimer is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/admin/SessionTimer.tsx <module evaluation>", "SessionTimer");
}),
"[project]/src/components/admin/SessionTimer.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SessionTimer",
    ()=>SessionTimer
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const SessionTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call SessionTimer() from the server but SessionTimer is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/admin/SessionTimer.tsx", "SessionTimer");
}),
"[project]/src/components/admin/SessionTimer.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SessionTimer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/src/components/admin/SessionTimer.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SessionTimer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/admin/SessionTimer.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SessionTimer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/app/admin-internal/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminLayout,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/admin/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/admin/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/admin/security.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$Sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/Sidebar.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SessionTimer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/SessionTimer.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
const metadata = {
    title: 'Admin - PickStocks',
    robots: 'noindex, nofollow'
};
async function AdminLayout({ children }) {
    const adminPrefix = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ADMIN_ROUTE_PREFIX"];
    // Get Supabase client and check authentication
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    if (!supabase) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])('/');
    }
    const { data: { user } } = await supabase.auth.getUser();
    // Not logged in at all - redirect to home
    if (!user) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])('/');
    }
    // Check if there are any admins at all (initial setup flow)
    const adminCount = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAdminCount"])();
    // No admins exist - redirect to initial setup
    if (adminCount === 0) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(`${adminPrefix}/setup`);
    }
    // Get admin user from admin_users table
    const adminUser = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAdminUser"])(user.id);
    // User is not an admin - redirect to home
    if (!adminUser) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])('/');
    }
    // Admin exists but hasn't set up TOTP yet
    if (!adminUser.totp_verified) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(`${adminPrefix}/setup-2fa`);
    }
    // Get admin session cookie
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    const sessionToken = cookieStore.get(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SESSION_CONFIG"].cookieName)?.value;
    // No admin session - need to verify TOTP
    if (!sessionToken) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(`${adminPrefix}/verify`);
    }
    // Validate the session (this is a server-side check)
    // For layouts, we need to use a different approach since we don't have the request object
    // We'll create a simple validation using the cookie
    const sessionValidation = await validateAdminSessionFromCookie(sessionToken);
    if (!sessionValidation) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(`${adminPrefix}/verify?expired=true`);
    }
    const { session, admin } = sessionValidation;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gray-950 flex",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$Sidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Sidebar"], {
                adminRole: admin.role,
                adminName: admin.display_name || admin.name || admin.email,
                adminPrefix: adminPrefix
            }, void 0, false, {
                fileName: "[project]/src/app/admin-internal/layout.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex flex-col min-h-screen",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "h-14 border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm flex items-center justify-between px-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-sm text-gray-400",
                                children: [
                                    "Welcome back, ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white",
                                        children: admin.display_name || admin.name || 'Admin'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/admin-internal/layout.tsx",
                                        lineNumber: 94,
                                        columnNumber: 27
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/admin-internal/layout.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SessionTimer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SessionTimer"], {
                                expiresAt: session.expires_at,
                                adminPrefix: adminPrefix
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin-internal/layout.tsx",
                                lineNumber: 96,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/admin-internal/layout.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "flex-1 p-6 overflow-auto",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/src/app/admin-internal/layout.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/admin-internal/layout.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/admin-internal/layout.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
/**
 * Validate admin session from cookie value
 * This is a simplified version for use in layouts where we don't have access to the Request object
 */ async function validateAdminSessionFromCookie(token) {
    const { createClient } = await __turbopack_context__.A("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-rsc] (ecmascript, async loader)");
    const url = ("TURBOPACK compile-time value", "https://ffqnvlywofqfiquybkrg.supabase.co");
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return null;
    const supabase = createClient(url, key);
    // Hash the token
    const { hashSessionToken } = await __turbopack_context__.A("[project]/src/lib/admin/security.ts [app-rsc] (ecmascript, async loader)");
    const tokenHash = hashSessionToken(token);
    const now = new Date().toISOString();
    // Find active session
    const { data: session, error } = await supabase.from('admin_sessions').select('*').eq('session_token_hash', tokenHash).eq('is_active', true).gt('expires_at', now).gt('max_lifetime_at', now).single();
    if (error || !session) return null;
    // Get admin user
    const { data: admin } = await supabase.from('admin_users').select('id, email, name, display_name, role').eq('id', session.admin_user_id).single();
    if (!admin) return null;
    return {
        session,
        admin
    };
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__fd9be703._.js.map