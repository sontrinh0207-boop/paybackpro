module.exports=[93695,(e,t,r)=>{t.exports=e.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},18622,(e,t,r)=>{t.exports=e.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},56704,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},24725,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},70406,(e,t,r)=>{t.exports=e.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},54799,(e,t,r)=>{t.exports=e.x("crypto",()=>require("crypto"))},82341,e=>{"use strict";var t=e.i(24389),r=e.i(54799);function n(e){return e?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"):""}function a(){return r.default.randomBytes(32).toString("hex")}async function s(e,r){let a=[],s=0,i=0,o=process.env.RESEND_API_KEY;if(!o)return{sent:0,failed:0,errors:["RESEND_API_KEY not configured"]};let l="https://ffqnvlywofqfiquybkrg.supabase.co",d=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!l||!d)return{sent:0,failed:0,errors:["Supabase not configured"]};let c=(0,t.createClient)(l,d),{data:p,error:u}=await c.from("email_subscribers").select("email, unsubscribe_token").eq("is_active",!0);if(u)return{sent:0,failed:0,errors:[u.message]};if(!p||0===p.length)return{sent:0,failed:0,errors:["No active subscribers"]};let h="https://www.pickstocks.io",x=process.env.ADMIN_NOTIFICATION_FROM||"picks@pickstocks.io";for(let t=0;t<p.length;t+=10){let l=p.slice(t,t+10);await Promise.all(l.map(async t=>{try{let l=t.unsubscribe_token?`${h}/api/email/unsubscribe?token=${t.unsubscribe_token}`:`${h}/api/email/unsubscribe?email=${encodeURIComponent(t.email)}`,{subject:d,html:c}=function(e){let t=`Your 5 Undervalued Stocks This Week (${e.weekStart})`,r=e.picks.map((e,t)=>{var r;return`
      <tr style="border-bottom: 1px solid #2C2C2E;">
        <td style="padding: 16px; color: #00D533; font-size: 20px; font-weight: bold;">#${t+1}</td>
        <td style="padding: 16px;">
          <div style="color: white; font-weight: bold; font-size: 16px;">${n(e.symbol)}</div>
          <div style="color: #8E8E93; font-size: 12px;">${n(e.name)}</div>
        </td>
        <td style="padding: 16px; text-align: right;">
          <div style="background: ${(r=e.score)>=70?"#00D533":r>=50?"#FFD60A":"#FF9500"}; color: black; font-weight: bold; padding: 6px 14px; border-radius: 8px; display: inline-block; font-size: 18px;">
            ${e.score}
          </div>
        </td>
        <td style="padding: 16px; text-align: right;">
          <div style="color: white;">$${e.price.toFixed(2)}</div>
          <div style="color: ${"Undervalued"===e.indicator?"#22c55e":"#8E8E93"}; font-size: 12px;">${n(e.indicator)}</div>
        </td>
      </tr>
    `}).join("");return{subject:t,html:`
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
        Weekly Picks - ${n(e.weekStart)}
      </p>
    </div>

    <!-- Headline -->
    <h2 style="color: white; text-align: center; font-size: 22px; margin-bottom: 24px;">
      Your 5 Undervalued Stocks This Week
    </h2>

    <!-- Stock table -->
    <table style="width: 100%; border-collapse: collapse; background: #1C1C1E; border-radius: 12px; overflow: hidden;">
      ${r}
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
      <a href="${n(e.unsubscribeUrl)}" style="color: #555; text-decoration: underline;">
        Unsubscribe
      </a>
    </p>
  </div>
</body>
</html>
  `.trim()}}({picks:e,weekStart:r,unsubscribeUrl:l}),p=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${o}`,"Content-Type":"application/json"},body:JSON.stringify({from:x,to:t.email,subject:d,html:c})});if(p.ok)s++;else{let e=await p.json();a.push(`${t.email}: ${e.message||"Send failed"}`),i++}}catch(e){a.push(`${t.email}: ${e instanceof Error?e.message:"Unknown error"}`),i++}})),t+10<p.length&&await new Promise(e=>setTimeout(e,1e3))}return{sent:s,failed:i,errors:a}}e.s(["generateUnsubscribeToken",()=>a,"sendWeeklyNewsletter",()=>s],82341)},10742,e=>{"use strict";var t=e.i(47909),r=e.i(68972),n=e.i(96250),a=e.i(59756),s=e.i(61916),i=e.i(74677),o=e.i(69741),l=e.i(16795),d=e.i(87718),c=e.i(95169),p=e.i(47587),u=e.i(66012),h=e.i(70101),x=e.i(26937),m=e.i(10372),g=e.i(93695);e.i(52474);var f=e.i(5232),b=e.i(89171),v=e.i(24389),y=e.i(82341);let w=new Map;async function R(e){try{var t;let r,n,a;if(t=(r=e.headers.get("x-forwarded-for"))?r.split(",")[0].trim():e.headers.get("x-real-ip")||"unknown",n=Date.now(),(a=w.get(t))&&!(n>a.resetAt)?a.count>=5||(a.count++,!1):(w.set(t,{count:1,resetAt:n+36e5}),!1))return b.NextResponse.json({error:"Too many requests. Please try again later."},{status:429});let{email:s}=await e.json();if(!s||"string"!=typeof s||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim()))return b.NextResponse.json({error:"Please enter a valid email address."},{status:400});let i=s.toLowerCase().trim(),o="https://ffqnvlywofqfiquybkrg.supabase.co",l=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!o||!l)return console.error("[Email Subscribe] Missing Supabase configuration"),b.NextResponse.json({error:"Service temporarily unavailable."},{status:500});let d=(0,v.createClient)(o,l),c=(0,y.generateUnsubscribeToken)(),{error:p}=await d.from("email_subscribers").upsert({email:i,source:"homepage_popup",subscribed_at:new Date().toISOString(),unsubscribed_at:null,is_active:!0,unsubscribe_token:c},{onConflict:"email"});return p&&console.error("[Email Subscribe] Database error:",p),b.NextResponse.json({success:!0})}catch(e){return console.error("[Email Subscribe] Unexpected error:",e),b.NextResponse.json({error:"Something went wrong. Please try again."},{status:500})}}e.s(["POST",()=>R],7588);var E=e.i(7588);let k=new t.AppRouteRouteModule({definition:{kind:r.RouteKind.APP_ROUTE,page:"/api/email/subscribe/route",pathname:"/api/email/subscribe",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/src/app/api/email/subscribe/route.ts",nextConfigOutput:"",userland:E}),{workAsyncStorage:C,workUnitAsyncStorage:S,serverHooks:A}=k;function _(){return(0,n.patchFetch)({workAsyncStorage:C,workUnitAsyncStorage:S})}async function P(e,t,n){k.isDev&&(0,a.addRequestMeta)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let b="/api/email/subscribe/route";b=b.replace(/\/index$/,"")||"/";let v=await k.prepare(e,t,{srcPage:b,multiZoneDraftMode:!1});if(!v)return t.statusCode=400,t.end("Bad Request"),null==n.waitUntil||n.waitUntil.call(n,Promise.resolve()),null;let{buildId:y,params:w,nextConfig:R,parsedUrl:E,isDraftMode:C,prerenderManifest:S,routerServerContext:A,isOnDemandRevalidate:_,revalidateOnlyGenerated:P,resolvedPathname:T,clientReferenceManifest:N,serverActionsManifest:$}=v,O=(0,o.normalizeAppPath)(b),q=!!(S.dynamicRoutes[O]||S.routes[T]),U=async()=>((null==A?void 0:A.render404)?await A.render404(e,t,E,!1):t.end("This page could not be found"),null);if(q&&!C){let e=!!S.routes[T],t=S.dynamicRoutes[O];if(t&&!1===t.fallback&&!e){if(R.experimental.adapterPath)return await U();throw new g.NoFallbackError}}let j=null;!q||k.isDev||C||(j="/index"===(j=T)?"/":j);let D=!0===k.isDev||!q,I=q&&!D;$&&N&&(0,i.setManifestsSingleton)({page:b,clientReferenceManifest:N,serverActionsManifest:$});let H=e.method||"GET",F=(0,s.getTracer)(),M=F.getActiveScopeSpan(),z={params:w,prerenderManifest:S,renderOpts:{experimental:{authInterrupts:!!R.experimental.authInterrupts},cacheComponents:!!R.cacheComponents,supportsDynamicResponse:D,incrementalCache:(0,a.getRequestMeta)(e,"incrementalCache"),cacheLifeProfiles:R.cacheLife,waitUntil:n.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0,onInstrumentationRequestError:(t,r,n,a)=>k.onRequestError(e,t,n,a,A)},sharedContext:{buildId:y}},K=new l.NodeNextRequest(e),B=new l.NodeNextResponse(t),L=d.NextRequestAdapter.fromNodeNextRequest(K,(0,d.signalFromNodeResponse)(t));try{let i=async e=>k.handle(L,z).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":t.statusCode,"next.rsc":!1});let r=F.getRootSpanAttributes();if(!r)return;if(r.get("next.span_type")!==c.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${r.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let n=r.get("next.route");if(n){let t=`${H} ${n}`;e.setAttributes({"next.route":n,"http.route":n,"next.span_name":t}),e.updateName(t)}else e.updateName(`${H} ${b}`)}),o=!!(0,a.getRequestMeta)(e,"minimalMode"),l=async a=>{var s,l;let d=async({previousCacheEntry:r})=>{try{if(!o&&_&&P&&!r)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let s=await i(a);e.fetchMetrics=z.renderOpts.fetchMetrics;let l=z.renderOpts.pendingWaitUntil;l&&n.waitUntil&&(n.waitUntil(l),l=void 0);let d=z.renderOpts.collectedTags;if(!q)return await (0,u.sendResponse)(K,B,s,z.renderOpts.pendingWaitUntil),null;{let e=await s.blob(),t=(0,h.toNodeOutgoingHttpHeaders)(s.headers);d&&(t[m.NEXT_CACHE_TAGS_HEADER]=d),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let r=void 0!==z.renderOpts.collectedRevalidate&&!(z.renderOpts.collectedRevalidate>=m.INFINITE_CACHE)&&z.renderOpts.collectedRevalidate,n=void 0===z.renderOpts.collectedExpire||z.renderOpts.collectedExpire>=m.INFINITE_CACHE?void 0:z.renderOpts.collectedExpire;return{value:{kind:f.CachedRouteKind.APP_ROUTE,status:s.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:r,expire:n}}}}catch(t){throw(null==r?void 0:r.isStale)&&await k.onRequestError(e,t,{routerKind:"App Router",routePath:b,routeType:"route",revalidateReason:(0,p.getRevalidateReason)({isStaticGeneration:I,isOnDemandRevalidate:_})},!1,A),t}},c=await k.handleResponse({req:e,nextConfig:R,cacheKey:j,routeKind:r.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:S,isRoutePPREnabled:!1,isOnDemandRevalidate:_,revalidateOnlyGenerated:P,responseGenerator:d,waitUntil:n.waitUntil,isMinimalMode:o});if(!q)return null;if((null==c||null==(s=c.value)?void 0:s.kind)!==f.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==c||null==(l=c.value)?void 0:l.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});o||t.setHeader("x-nextjs-cache",_?"REVALIDATED":c.isMiss?"MISS":c.isStale?"STALE":"HIT"),C&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let g=(0,h.fromNodeOutgoingHttpHeaders)(c.value.headers);return o&&q||g.delete(m.NEXT_CACHE_TAGS_HEADER),!c.cacheControl||t.getHeader("Cache-Control")||g.get("Cache-Control")||g.set("Cache-Control",(0,x.getCacheControlHeader)(c.cacheControl)),await (0,u.sendResponse)(K,B,new Response(c.value.body,{headers:g,status:c.value.status||200})),null};M?await l(M):await F.withPropagatedContext(e.headers,()=>F.trace(c.BaseServerSpan.handleRequest,{spanName:`${H} ${b}`,kind:s.SpanKind.SERVER,attributes:{"http.method":H,"http.target":e.url}},l))}catch(t){if(t instanceof g.NoFallbackError||await k.onRequestError(e,t,{routerKind:"App Router",routePath:O,routeType:"route",revalidateReason:(0,p.getRevalidateReason)({isStaticGeneration:I,isOnDemandRevalidate:_})},!1,A),q)throw t;return await (0,u.sendResponse)(K,B,new Response(null,{status:500})),null}}e.s(["handler",()=>P,"patchFetch",()=>_,"routeModule",()=>k,"serverHooks",()=>A,"workAsyncStorage",()=>C,"workUnitAsyncStorage",()=>S],10742)}];

//# sourceMappingURL=%5Broot-of-the-server%5D__75221031._.js.map