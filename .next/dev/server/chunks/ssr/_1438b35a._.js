module.exports = [
"[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-rsc] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "server/chunks/ssr/node_modules_@supabase_dcb5274c._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-rsc] (ecmascript)");
    });
});
}),
"[project]/src/lib/admin/security.ts [app-rsc] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.resolve().then(() => {
        return parentImport("[project]/src/lib/admin/security.ts [app-rsc] (ecmascript)");
    });
});
}),
];