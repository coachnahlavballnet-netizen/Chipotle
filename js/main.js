/* Shared layout + rendering for every page. Reads SITE_CONFIG and CATALOG. */
(function () {
  const C = window.SITE_CONFIG, CAT = window.CATALOG;
  const page = document.body.dataset.page || "";

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ph = (s) => esc(s).replace(/\[\[([^\]]+)\]\]/g, '<span class="ph">[[$1]]</span>');
  const isPlaceholder = (v) => !v || /^\{\{.*\}\}$|^\[\[.*\]\]$/.test(v);
  window.SITE = { esc, ph, isPlaceholder };

  /* ---------- Header ---------- */
  const NAV = [
    ["shop", "Shop", "shop.html"],
    ["styling", "Styling", "styling.html"],
    ["parties", "Parties", "parties.html"],
    ["vip", "VIP list", "vip.html"],
    ["about", "About", "about.html"],
    ["visit", "Visit", "visit.html"],
  ];
  const ticker = ["new in every week", "shop small, dress loud", "book a styling sesh", "throw a shopping party", "join the VIP list", "fit check approved"];
  const t = ticker.map((x) => `<span>${esc(x)}</span>`).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <div class="marquee" aria-hidden="true"><div class="marquee__track">${t}${t}${t}${t}</div></div>
    <header class="site-header">
      <nav class="wrap nav" aria-label="Main">
        <a class="logo" href="index.html" aria-label="Home">
          <span class="logo__mark" aria-hidden="true">logo</span>
          <span class="logo__word">${ph(C.brand.name)}</span>
        </a>
        <button class="nav__toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu">☰</button>
        <ul class="nav__links" id="nav-links">
          ${NAV.map(([k, l, h]) => `<li><a href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}
        </ul>
        <a class="btn btn--cherry btn--sm nav__cta" href="shop.html">Shop new in</a>
      </nav>
    </header>`;
    const btn = document.querySelector(".nav__toggle"), links = document.getElementById("nav-links");
    btn.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "✕" : "☰";
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && links.classList.contains("open")) btn.click(); });
  }

  /* ---------- Footer ---------- */
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML = `
    <footer class="site-footer">
      <div class="checker checker--thin" aria-hidden="true"></div>
      <div class="wrap">
        <p class="footer__big">see you <em>in the</em> fitting room.</p>
        <div class="footer__grid">
          <div>
            <h4>Come say hi</h4>
            <ul>
              <li>${ph(C.brand.address)}</li>
              <li>${ph(C.brand.hours)}</li>
              <li><a href="tel:${esc(C.brand.phone)}">${ph(C.brand.phone)}</a></li>
              <li><a href="mailto:${esc(C.brand.email)}">${ph(C.brand.email)}</a></li>
            </ul>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a href="shop.html">New in</a></li>
              <li><a href="shop.html#vibes">Shop the vibe</a></li>
              <li><a href="${esc(C.links.GIFT_CARD_URL)}" data-store-link>Gift cards</a></li>
              <li><a href="${esc(C.links.MEMBER_PORTAL_URL)}" data-store-link>My account</a></li>
            </ul>
          </div>
          <div>
            <h4>Book</h4>
            <ul>
              <li><a href="styling.html">Styling session</a></li>
              <li><a href="parties.html">Shopping party</a></li>
              <li><a href="vip.html">VIP list</a></li>
            </ul>
          </div>
          <div>
            <h4>Info</h4>
            <ul>
              <li><a href="visit.html#faq">FAQ & returns</a></li>
              <li><a href="privacy.html">Privacy policy</a></li>
              <li><a href="${esc(C.brand.instagram)}">Instagram</a> · <a href="${esc(C.brand.tiktok)}">TikTok</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom"><span>© ${new Date().getFullYear()} ${ph(C.brand.name)}</span><span>small shop, big closet ✦</span></div>
      </div>
    </footer>
    <div class="mobile-bar"><a class="btn btn--cherry" href="shop.html">Shop new in</a></div>
    <div class="toast" role="status" aria-live="polite" hidden></div>`;
  }

  document.querySelectorAll("[data-brand]").forEach((el) => { el.innerHTML = ph(C.brand[el.dataset.brand] || ""); });
  document.querySelectorAll("[data-ph]").forEach((el) => { el.innerHTML = ph(el.textContent); });

  /* ---------- Toast (preview notes) ---------- */
  function toast(html) {
    const el = document.querySelector(".toast");
    if (!el) return;
    el.innerHTML = html; el.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(() => (el.hidden = true), 4200);
  }
  window.SITE.toast = toast;

  /* Store links that are still placeholders: explain instead of going nowhere. */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const href = a.getAttribute("href");
    if (/^\{\{.*\}\}$/.test(href)) {
      e.preventDefault();
      toast(`<strong>Preview:</strong> this goes to <code>${esc(href)}</code>. Add the real link in <code>js/site-config.js</code>.`);
    }
  });

  /* ---------- Product cards (polaroids) ---------- */
  function art(item, cls = "") {
    return `<div class="pol__art pol__art--${item.color} ${cls}" aria-hidden="true">
      <svg viewBox="0 0 100 100">${CAT.shapes[item.shape] || ""}</svg></div>`;
  }
  function action(item) {
    if (item.status === "coming") return `<a class="btn btn--butter btn--sm" href="waitlist.html?item=${item.id}">Notify me</a>`;
    if (item.status === "soldout") return `<a class="btn btn--sm" href="waitlist.html?item=${item.id}">Join waitlist</a>`;
    return `<a class="btn btn--cherry btn--sm" href="${esc(C.products[item.id] || C.links.STORE_URL)}">Shop it</a>`;
  }
  function card(item) {
    const b = CAT.badges[item.status];
    return `<article class="pol" data-vibes="${item.vibes.join(" ")}">
      <span class="tape" aria-hidden="true"></span>
      ${art(item)}
      ${b ? `<span class="badge ${b.cls}">${b.text}</span>` : ""}
      <div class="pol__meta">
        <h3>${ph(item.name)}</h3>
        <p class="pol__cat">${esc(item.cat)}</p>
        <div class="pol__foot"><span class="pol__price">${ph(item.price)}</span>${action(item)}</div>
      </div>
    </article>`;
  }
  window.SITE.card = card;
  window.SITE.art = art;

  document.querySelectorAll("[data-products]").forEach((row) => {
    const want = row.dataset.products; // "new" | "all" | comma ids
    let items = CAT.items;
    if (want === "new") items = items.filter((i) => ["new", "low", "coming"].includes(i.status)).concat(items.filter((i) => i.status === "live")).slice(0, 6);
    else if (want !== "all") items = want.split(",").map((id) => CAT.get(id)).filter(Boolean);
    row.innerHTML = items.map(card).join("");
  });

  /* ---------- Vibe filter chips ---------- */
  document.querySelectorAll("[data-vibe-filter]").forEach((bar) => {
    const target = document.querySelector(bar.dataset.vibeFilter);
    const start = new URLSearchParams(location.search).get("vibe") || "all";
    bar.innerHTML = CAT.vibes.map((v) => `<button type="button" class="chip" aria-pressed="${v.id === start}" data-v="${v.id}">${esc(v.label)}</button>`).join("");
    function apply(v) {
      bar.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.v === v));
      let shown = 0;
      target.querySelectorAll(".pol").forEach((p) => {
        const on = v === "all" || p.dataset.vibes.split(" ").includes(v);
        p.hidden = !on; if (on) shown++;
      });
      const empty = document.querySelector("[data-empty]");
      if (empty) empty.hidden = shown > 0;
    }
    bar.addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) apply(c.dataset.v); });
    apply(start);
  });

  /* Vibe tiles on home link to the filtered shop */
  document.querySelectorAll("[data-vibe-tiles]").forEach((el) => {
    el.innerHTML = CAT.vibes.filter((v) => v.id !== "all").map((v, i) =>
      `<a class="vibe-tile vibe-tile--${i % 5}" href="shop.html?vibe=${v.id}#vibes"><span>${esc(v.label)}</span><b aria-hidden="true">→</b></a>`).join("");
  });

  /* ---------- Fit builder (home) ---------- */
  const fit = document.querySelector("[data-fit]");
  if (fit) {
    const slots = {
      top: CAT.items.filter((i) => ["tee", "cardigan", "blazer"].includes(i.shape)),
      bottom: CAT.items.filter((i) => ["jeans", "skirt"].includes(i.shape)),
      extra: CAT.items.filter((i) => ["bag", "earrings"].includes(i.shape)),
    };
    const pos = { top: 0, bottom: 0, extra: 0 };
    function draw() {
      Object.keys(slots).forEach((k) => {
        const item = slots[k][pos[k]];
        const box = fit.querySelector(`[data-slot="${k}"]`);
        box.querySelector(".fit__art").innerHTML = art(item);
        box.querySelector(".fit__name").innerHTML = ph(item.name);
      });
      const ids = Object.keys(slots).map((k) => slots[k][pos[k]]);
      fit.querySelector("[data-fit-list]").innerHTML = ids.map((i) => `<li><span>${ph(i.name)}</span> <span>${ph(i.price)}</span></li>`).join("");
    }
    fit.addEventListener("click", (e) => {
      const b = e.target.closest("[data-step]");
      if (!b) return;
      const k = b.closest("[data-slot]").dataset.slot, n = slots[k].length;
      pos[k] = (pos[k] + Number(b.dataset.step) + n) % n;
      draw();
    });
    fit.querySelector("[data-shuffle]").addEventListener("click", () => {
      Object.keys(slots).forEach((k) => (pos[k] = Math.floor(Math.random() * slots[k].length)));
      draw();
    });
    draw();
  }

  /* "You might also like" under forms */
  document.querySelectorAll("[data-also-like]").forEach((el) => {
    el.innerHTML = el.dataset.alsoLike.split(",").map((id) => CAT.get(id)).filter(Boolean).slice(0, 3).map(card).join("");
  });
})();
