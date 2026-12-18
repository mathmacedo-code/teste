// Aviso de cookies: nenhuma tag de terceiros é carregada antes do "Aceitar".
const box = document.querySelector("[data-consent]");
if (box) {
  const KEY = "edan-consent";
  const cfg = JSON.parse(box.dataset.tags || "{}");
  let loaded = false;
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch {} };
  const add = (src) => {
    const s = document.createElement("script");
    s.async = true;
    s.src = src;
    document.head.append(s);
  };

  function load() {
    if (loaded || location.protocol === "file:") return;
    loaded = true;
    const dl = (window.dataLayer ||= []);
    function gtag() { dl.push(arguments); }
    if (cfg.google?.length) {
      gtag("js", new Date());
      cfg.google.forEach((id) => gtag("config", id));
      add("https://www.googletagmanager.com/gtag/js?id=" + cfg.google[0]);
    }
    if (cfg.gtm?.length) dl.push({ "gtm.start": Date.now(), event: "gtm.js" });
    (cfg.gtm || []).forEach((id) => add("https://www.googletagmanager.com/gtm.js?id=" + id));
    if (cfg.metaPixel) {
      const f = (window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); });
      window._fbq = f;
      f.push = f;
      f.loaded = true;
      f.version = "2.0";
      f.queue = [];
      add("https://connect.facebook.net/en_US/fbevents.js");
      f("init", cfg.metaPixel);
      f("track", "PageView");
    }
  }

  const choose = (v) => {
    const was = read();
    save(v);
    box.hidden = true;
    if (v === "yes") load();
    else if (was === "yes") location.reload(); // revogou: recarrega sem as tags
  };
  box.querySelector("[data-consent-yes]").addEventListener("click", () => choose("yes"));
  box.querySelector("[data-consent-no]").addEventListener("click", () => choose("no"));
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-consent-open]")) box.hidden = false;
    // evento para medir cliques no WhatsApp (criar o acionador no Tag Manager)
    if (e.target.closest('a[href*="wa.me/"]')) window.dataLayer?.push({ event: "whatsapp_click" });
  });

  if (read() === "yes") load();
  else if (read() !== "no") box.hidden = false;
}
