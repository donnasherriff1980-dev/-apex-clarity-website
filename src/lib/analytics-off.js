// Must be the first import in main.jsx, so it runs before the Base44 SDK loads.
//
// The hosting server adds <meta name="base44-analytics" content="on">. In "on" mode the
// SDK stores an anonymous analytics id in the visitor's browser before any consent
// choice. The Privacy and Cookie policies say no analytics runs (and none is sent:
// analytics is disabled in base44Client.js and the tracker is off in vite.config.js), so
// switch the mode to "off" here. The SDK then keeps its id in memory for the tab only
// and never writes it to the device. Ids stored by earlier visits are removed.
try {
  for (const [name, value] of [["base44-analytics", "off"], ["base44-visitor-tracking", "consent"]]) {
    let meta = document.querySelector(`meta[name="${name}"]`);
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = name;
      document.head.appendChild(meta);
    }
    meta.content = value;
  }
  window.localStorage.removeItem("base44_analytics_session_id");
  // Referral cookies the hosting server's visitor-tracking script may have set.
  for (const c of ["base44_referrer_id", "base44_referrer_origin"]) {
    if (document.cookie.includes(c + "=")) document.cookie = c + "=; Max-Age=0; Path=/; Secure; SameSite=Lax";
  }
} catch {
  // Storage unavailable: nothing was stored.
}
