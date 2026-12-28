// Google Analytics: the property of the osrs.cloud sites, told apart by hostname. It counts in-app navigation itself.
// Ad features are off.
// Opt out: localStorage.ga_ignore = "true".
(function () {
  if (!/(^|\.)garand\.dev$/.test(location.hostname)) return;
  try {
    if (localStorage.getItem("ga_ignore") === "true") return;
  } catch (e) {}
  var id = "G-4HTTH4E83N";
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  gtag("js", new Date());
  gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  addEventListener("load", function () {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(s);
  });
})();
