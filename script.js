/* =========================================================
   Movi-e do Brasil · one page
   ========================================================= */

// ---- CONFIGURAÇÃO (edite aqui) ----------------------------
const WHATSAPP = "5577981143154"; // (77) 98114-3154

// Os produtos ficam em produtos.json e são editados pelo painel (tools/).
// Esta lista é só reserva, caso o arquivo não carregue.
const PRODUTOS_RESERVA = [
  {"id": "x15-pro", "nome": "Scooter X15 Pro", "cat": "scooter", "tag": "Sem CNH", "vel": "32 km/h", "aut": "50 km", "motor": "1000 W", "preco": "Consulte", "img": "pecas/produtos/x15-pro.jpg", "ficha": "pecas/fichas/x15-pro.jpg"},
  {"id": "v80-pro", "nome": "Bicicleta Elétrica V80 Pro", "cat": "bike", "tag": "Sem CNH", "vel": "32 km/h", "aut": "60 km", "motor": "1000 W", "preco": "Consulte", "img": "pecas/produtos/v80-pro.jpg", "ficha": "pecas/fichas/v80-pro.jpg"},
  {"id": "x13", "nome": "Scooter Elétrica X13", "cat": "scooter", "tag": "80 a 100 km", "vel": "32 km/h", "aut": "100 km", "motor": "1000 W", "preco": "Consulte", "img": "pecas/produtos/x13.jpg", "ficha": "pecas/fichas/x13.jpg"},
  {"id": "pop", "nome": "Bike Elétrica Pop", "cat": "bike", "tag": "6 cores", "vel": "Consulte", "aut": "40 km", "motor": "800 W", "preco": "Consulte", "img": "pecas/produtos/pop.jpg", "ficha": "pecas/fichas/pop.jpg"},
  {"id": "ride-on", "nome": "Scooter Ride On", "cat": "scooter", "tag": "Sem CNH", "vel": "32 km/h", "aut": "Consulte", "motor": "1000 W", "preco": "Consulte", "img": "pecas/produtos/ride-on.jpg", "ficha": "pecas/fichas/ride-on.jpg"},
  {"id": "e9-pro-eflow", "nome": "Moto Elétrica E9 Pro Eflow", "cat": "scooter", "tag": "Apple CarPlay", "vel": "Consulte", "aut": "60 km", "motor": "1000 W", "preco": "Consulte", "img": "pecas/produtos/e9-pro-eflow.jpg", "ficha": "pecas/fichas/e9-pro-eflow.jpg"},
  {"id": "tank", "nome": "Bike Elétrica Tank Movi-e", "cat": "bike", "tag": "NFC e alarme", "vel": "Consulte", "aut": "65 km", "motor": "1000 W", "preco": "Consulte", "img": "pecas/produtos/tank.jpg", "ficha": "pecas/fichas/tank.jpg"},
  {"id": "sl01-triciclo", "nome": "Triciclo Elétrico SL01", "cat": "scooter", "tag": "Triciclo", "vel": "32 km/h", "aut": "90 km", "motor": "1000 W", "preco": "Consulte", "img": "pecas/produtos/sl01-triciclo.jpg", "ficha": "pecas/fichas/sl01-triciclo.jpg"},
  {"id": "p80", "nome": "Patinete Elétrico P80", "cat": "patinete", "tag": "LED RGB", "vel": "30 km/h", "aut": "25 km", "motor": "350 W", "preco": "Consulte", "img": "pecas/produtos/p80.jpg", "ficha": "pecas/fichas/p80.jpg"},
  {"id": "p70", "nome": "Patinete Elétrico P70", "cat": "patinete", "tag": "Dobrável", "vel": "30 km/h", "aut": "25 km", "motor": "500 W", "preco": "Consulte", "img": "pecas/produtos/p70.jpg", "ficha": "pecas/fichas/p70.jpg"},
  {"id": "p10", "nome": "Patinete Elétrico P10", "cat": "patinete", "tag": "Dobrável", "vel": "32 km/h", "aut": "28 km", "motor": "350 W", "preco": "Consulte", "img": "pecas/produtos/p10.jpg", "ficha": "pecas/fichas/p10.jpg"},
  {"id": "patinete-banco", "nome": "Patinete com Bolsa e Banco", "cat": "patinete", "tag": "Com banco", "vel": "25 km/h", "aut": "30 km", "motor": "350 W", "preco": "Consulte", "img": "pecas/produtos/patinete-banco.jpg", "ficha": "pecas/fichas/patinete-banco.jpg"},
];
// ------------------------------------------------------------

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const brl = (n) => "R$ " + Math.round(n).toLocaleString("pt-BR");

// ---- logo: usa pecas/logo.png; sem o arquivo, mostra um M com raio ----
const LOGO_FALLBACK = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 30V11l7 9 6-8 6 8 7-9v19" fill="none" stroke="#c6ff3d" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M22 14l-5 9h5l-3 8 8-11h-5l3-6z" fill="#c6ff3d"/></svg>`;
$$("[data-logo]").forEach((el) => {
  const img = new Image();
  img.alt = "Movi-e do Brasil";
  img.onload = () => { el.innerHTML = ""; el.appendChild(img); };
  img.onerror = () => { el.innerHTML = LOGO_FALLBACK; };
  img.src = "pecas/logo.png";
});

// ---- fotos que ainda não existem: some a <img> e fica o espaço reservado ----
$$(".photo img").forEach((img) => {
  const kill = () => img.remove();
  if (img.complete && img.naturalWidth === 0) kill(); else img.addEventListener("error", kill);
});

// ---- Pixel da Meta: todo clique que abre o WhatsApp conta como "Contato" ----
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href*="wa.me"]');
  if (!a || typeof window.fbq !== "function") return;
  const card = a.closest(".prod");
  const onde = card ? card.querySelector("h3")?.textContent : (a.classList.contains("wa-float") ? "Botão flutuante" : a.textContent.trim());
  window.fbq("track", "Contact", { content_name: (onde || "WhatsApp").slice(0, 80) });
});

// ---- links de WhatsApp ----
$$("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa);
  a.target = "_blank";
  a.rel = "noopener";
});

// ---- produtos ----
const ICON = { bike: "#v-bike", scooter: "#v-scooter", patinete: "#v-kick" };
const CAT_NOME = { bike: "Bike", scooter: "Scooter", patinete: "Patinete" };
const grid = $("#prodGrid");
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function renderProdutos(lista) {
  grid.innerHTML = lista.map((p, i) => `
  <article class="prod tilt" data-cat="${esc(p.cat)}" data-reveal style="--d:${(i % 3) * 0.1}s">
    <div class="prod-media">
      <span class="prod-tag">${esc(p.tag || CAT_NOME[p.cat])}</span>
      <svg class="vehicle" viewBox="0 0 240 160" aria-hidden="true"><use href="${ICON[p.cat] || ICON.bike}"/></svg>
      ${p.img ? `<img src="${esc(p.img)}${p.v ? "?v=" + esc(p.v) : ""}" alt="${esc(p.nome)}" loading="lazy" onerror="this.remove()">` : ""}
      ${p.ficha ? `<button class="prod-ficha" type="button" data-ficha="${esc(p.ficha)}" data-nome="${esc(p.nome)}">Ficha técnica</button>` : ""}
    </div>
    <div class="prod-body">
      <h3>${esc(p.nome)}</h3>
      <ul class="specs">
        <li><b>${esc(p.vel)}</b><span>Velocidade</span></li>
        <li><b>${esc(p.aut)}</b><span>Autonomia</span></li>
        <li><b>${esc(p.motor)}</b><span>Motor</span></li>
      </ul>
      <div class="prod-foot">
        <div class="price"><small>Preço</small><b>${esc(p.preco)}</b></div>
        <a class="btn btn-sm btn-lime" target="_blank" rel="noopener"
           href="${waLink(`Olá! Tenho interesse no ${p.nome}. Pode me passar preço e condições?`)}">Quero este</a>
      </div>
    </div>
  </article>`).join("");
  // quando a foto do produto carrega, esconde a ilustração
  $$(".prod-media img", grid).forEach((img) => {
    const hide = () => { const svg = img.parentElement.querySelector(".vehicle"); if (svg) svg.style.display = "none"; };
    if (img.complete && img.naturalWidth) hide(); else img.addEventListener("load", hide);
  });
  $$("[data-reveal]", grid).forEach((el) => io.observe(el));
}

// ---- ficha técnica: abre a arte do produto em tela cheia ----
const ficha = $("#ficha"), fichaImg = $("#fichaImg");
grid.addEventListener("click", (e) => {
  const b = e.target.closest("[data-ficha]");
  if (!b || !ficha) return;
  fichaImg.src = b.dataset.ficha;
  fichaImg.alt = "Ficha técnica: " + b.dataset.nome;
  ficha.showModal();
});
ficha?.addEventListener("click", (e) => { if (e.target === ficha || e.target.closest("[data-fechar]")) ficha.close(); });

// filtros
function filtrar(cat) {
  $$(".chip").forEach((c) => { const on = c.dataset.filter === cat; c.classList.toggle("is-on", on); c.setAttribute("aria-selected", on); });
  $$(".prod").forEach((card, i) => {
    const show = cat === "all" || card.dataset.cat === cat;
    card.classList.toggle("is-hidden", !show);
    if (show && !reduced) {
      card.classList.remove("is-in");
      card.style.setProperty("--d", `${(i % 3) * 0.06}s`);
      requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add("is-in")));
    }
  });
}
$$(".chip").forEach((c) => c.addEventListener("click", () => filtrar(c.dataset.filter)));
$$("[data-filter-link]").forEach((a) => a.addEventListener("click", () => filtrar(a.dataset.filterLink)));

// ---- aparecer ao rolar ----
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
}, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
$$("[data-reveal]").forEach((el) => io.observe(el));
// o topo aparece logo ao abrir, sem esperar o observador
requestAnimationFrame(() => requestAnimationFrame(() => $$(".hero [data-reveal]").forEach((el) => { el.classList.add("is-in"); io.unobserve(el); })));

// ---- barra de progresso, nav, botão flutuante ----
const bar = $(".progress span"), nav = $("#nav"), waFloat = $(".wa-float");
const sections = $$("main section[id]");
const links = $$(".nav-links a");
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  nav.classList.toggle("scrolled", y > 40);
  waFloat.classList.toggle("show", y > innerHeight * 0.6);
  let current = "";
  sections.forEach((s) => { if (s.offsetTop - 140 <= y) current = s.id; });
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---- menu mobile ----
const burger = $("#burger"), navLinks = $("#navLinks");
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", open);
  navLinks.classList.toggle("open", open);
});
links.forEach((a) => a.addEventListener("click", () => { burger.setAttribute("aria-expanded", "false"); navLinks.classList.remove("open"); }));

// ---- efeitos de mouse (só em telas com mouse) ----
if (matchMedia("(hover:hover)").matches && !reduced) {
  const glow = $(".cursor-glow");
  addEventListener("pointermove", (e) => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });

  // botões magnéticos
  $$(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });

  // cartões com inclinação 3D
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".tilt");
    $$(".tilt.tilting").forEach((c) => { if (c !== card) { c.classList.remove("tilting"); c.style.transform = ""; } });
    if (!card || !card.classList.contains("is-in")) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.classList.add("tilting");
    card.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 8}deg) translateY(-6px)`;
    card.style.setProperty("--mx", x * 100 + "%");
    card.style.setProperty("--my", y * 100 + "%");
  });

  // parallax suave no visual do hero
  const hv = $(".hero-visual");
  addEventListener("pointermove", (e) => {
    if (scrollY > innerHeight) return;
    const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
    hv.style.translate = `${dx * -18}px ${dy * -18}px`;
  });
}

// ---- canvas do hero: linhas de velocidade e partículas ----
(function heroCanvas() {
  const c = $("#heroCanvas"); if (!c || reduced) return;
  const ctx = c.getContext("2d");
  let w, h, dpr, parts = [], running = true;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((w * h) / 16000);
    parts = Array.from({ length: n }, () => spawn(true));
  }
  function spawn(any) {
    return { x: any ? Math.random() * w : w + 20, y: Math.random() * h, v: 0.6 + Math.random() * 2.6, l: 10 + Math.random() * 70, a: 0.15 + Math.random() * 0.5 };
  }
  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.x -= p.v;
      if (p.x + p.l < 0) Object.assign(p, spawn(false));
      const g = ctx.createLinearGradient(p.x, 0, p.x + p.l, 0);
      g.addColorStop(0, `rgba(198,255,61,${p.a})`); g.addColorStop(1, "rgba(198,255,61,0)");
      ctx.strokeStyle = g; ctx.lineWidth = p.v > 2.4 ? 1.6 : 1;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.l, p.y); ctx.stroke();
    }
    requestAnimationFrame(frame);
  }
  size(); addEventListener("resize", size);
  new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) frame(); }).observe(c);
  frame();
})();

// ---- calculadora de economia ----
(function calc() {
  const inG = $("#inGasto"), inK = $("#inKm");
  const CUSTO_KM = 0.03; // R$ por km na recarga (estimativa)
  const arc = $("#gaugeArc"), CIRC = 2 * Math.PI * 84;
  arc.style.strokeDasharray = CIRC;
  let shown = { ano: 0 };
  function fill(input) { input.style.setProperty("--p", ((input.value - input.min) / (input.max - input.min)) * 100 + "%"); }
  function animate(el, from, to) {
    if (reduced) { el.textContent = brl(to); return; }
    const t0 = performance.now(), dur = 700;
    (function step(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = brl(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  function update() {
    const gasto = +inG.value, km = +inK.value;
    fill(inG); fill(inK);
    $("#vGasto").textContent = brl(gasto);
    $("#vKm").textContent = km + " km";
    const recarga = km * 30 * CUSTO_KM;
    const mes = Math.max(0, gasto - recarga), ano = mes * 12;
    $("#outRecarga").textContent = brl(recarga);
    $("#outMes").textContent = brl(mes);
    $("#out3").textContent = brl(ano * 3);
    animate($("#outAno"), shown.ano, ano); shown.ano = ano;
    const pct = Math.min(1, ano / 14000);
    arc.style.strokeDashoffset = CIRC * (1 - pct);
  }
  inG.addEventListener("input", update); inK.addEventListener("input", update);
  new IntersectionObserver(([e], obs) => { if (e.isIntersecting) { update(); obs.disconnect(); } }, { threshold: 0.4 }).observe($(".eco-panel"));
  fill(inG); fill(inK);
})();

$("#year").textContent = new Date().getFullYear();

// ---- carrega os produtos ----
fetch("produtos.json", { cache: "no-store" })
  .then((r) => (r.ok ? r.json() : Promise.reject()))
  .then(renderProdutos)
  .catch(() => renderProdutos(PRODUTOS_RESERVA));
