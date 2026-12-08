/* ===== CONFIGURAÇÃO — dados do escritório ===== */
const CFG = {
  whats: "5584992333636",                 // WhatsApp do plantão (só números, com 55 + DDD)
  tel: "+5584992333636",                  // telefone para o botão "Ligar agora"
  telFmt: "(84) 99233-3636",
  oab: "",                                // ex.: "OAB/RN 00.000"
  endereco: "Rua Dr. Luiz Felipe Câmara, 55 · Themis Tower, Lagoa Nova, Natal/RN",
  igEscritorio: "https://www.instagram.com/s.a.advocaciacriminal/",
  igPessoal: "https://www.instagram.com/_samuelabrantes/",
  linkedin: "https://www.linkedin.com/in/samuel-abrantes/"
};
/* ============================================== */
{
  const WI = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>';
  const wa = (msg) => CFG.whats
    ? "https://wa.me/" + CFG.whats + "?text=" + encodeURIComponent(msg || "Olá, Dr. Samuel! Vim pela página e preciso de um advogado criminalista.")
    : "https://ig.me/m/s.a.advocaciacriminal";
  window.waLink = wa; window.WI = WI;
  document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; if (a.classList.contains("wi")) a.insertAdjacentHTML("afterbegin", WI); });
  document.querySelectorAll("[data-tel]").forEach(a => { a.href = "tel:" + CFG.tel; });
  document.querySelectorAll("[data-cfg]").forEach(a => { const v = CFG[a.dataset.cfg]; if (v) { a.href = v; a.target = "_blank"; a.rel = "noopener"; } });
  document.querySelectorAll("[data-txt]").forEach(el => { const v = CFG[el.dataset.txt]; if (v) el.textContent = v; });
  const maps = document.querySelector("[data-maps]");
  if (maps) maps.href = "https://www.google.com/maps/search/" + encodeURIComponent(CFG.endereco || "Themis Tower Lagoa Nova Natal RN");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { threshold: .1 });
  window.revealAll = () => document.querySelectorAll(".rv:not(.on)").forEach(el => io.observe(el));
  window.revealAll();
  const io3 = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io3.unobserve(e.target); const el = e.target, to = +el.dataset.count, t0 = performance.now(); const step = t => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }), { threshold: .6 });
  document.querySelectorAll("[data-count]").forEach(el => io3.observe(el));
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
}
