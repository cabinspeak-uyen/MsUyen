/* Đếm lượt xem web bằng Google Analytics (G-1ELQ4MD2GS), qua Tag Manager.
   Chỉ dùng để thống kê: đã tắt phần quảng cáo và cá nhân hóa. */
if (location.hostname === "cabinspeak-uyen.github.io") {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  gtag("set", "allow_google_signals", false);
  gtag("js", new Date());
  const t = document.createElement("script");
  t.async = true;
  t.src = "https://www.googletagmanager.com/gtm.js?id=GTM-TGNG6VLV";
  document.head.append(t);
}
