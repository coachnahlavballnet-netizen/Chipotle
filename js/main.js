/* Shared layout + rendering. Header/footer are built here so every page
   stays in sync. Reads SITE_CONFIG and CATALOG. */
(function () {
  const C = window.SITE_CONFIG, CAT = window.CATALOG;
  const page = document.body.dataset.page || "";

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* Escape text and mark any [[PLACEHOLDER]] so it's easy to spot. */
  const ph = (s) => esc(s).replace(/\[\[([^\]]+)\]\]/g, '<span class="ph">[[$1]]</span>');
  const isPlaceholder = (v) => !v || /^\{\{.*\}\}$|^\[\[.*\]\]$/.test(v);
  window.SITE = { esc, ph, isPlaceholder };

  /* ---------- Header ---------- */
  const NAV = [
    ["menu", "Menu", "menu.html"],
    ["catering", "Catering", "catering.html"],
    ["group", "Group orders", "group-order.html"],
    ["rewards", "Rewards", "rewards.html"],
    ["values", "Our vibe", "about.html"],
    ["contact", "Find us", "contact.html"],
  ];
  const ticker = ["build it your way", "order ahead, skip the line", "catering for the group chat", "join rewards", "extra guac energy", "no crumbs left"];
  const tickerHTML = [...ticker, ...ticker].map((t) => `<span>${esc(t)}</span>`).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <div class="marquee" aria-hidden="true"><div class="marquee__track">${tickerHTML}${tickerHTML}</div></div>
    <header class="site-header">
      <nav class="wrap nav" aria-label="Main">
        <a class="logo" href="index.html" aria-label="Home">
          <span class="logo__mark" aria-hidden="true">your<br>logo</span>
          <span class="logo__word">${ph(C.brand.name)}</span>
        </a>
        <button class="nav__toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu">☰</button>
        <ul class="nav__links" id="nav-links">
          ${NAV.map(([k, label, href]) => `<li><a href="${href}"${k === page ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}
        </ul>
        <a class="btn btn--primary btn--sm nav__cta" href="menu.html">Order now →</a>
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
      <div class="wrap">
        <p class="footer__big stack">Stay hungry.</p>
        <div class="footer__grid">
          <div>
            <h4>Say hi</h4>
            <ul>
              <li><a href="mailto:${esc(C.brand.email)}">${ph(C.brand.email)}</a></li>
              <li><a href="tel:${esc(C.brand.phone)}">${ph(C.brand.phone)}</a></li>
              <li>${ph(C.brand.address)}</li>
              <li>${ph(C.brand.hours)}</li>
            </ul>
          </div>
          <div>
            <h4>Eat</h4>
            <ul>
              <li><a href="menu.html">Menu</a></li>
              <li><a href="catering.html">Catering</a></li>
              <li><a href="group-order.html">Group orders</a></li>
              <li><a href="rewards.html">Rewards</a></li>
            </ul>
          </div>
          <div>
            <h4>More</h4>
            <ul>
              <li><a href="about.html">Our vibe</a></li>
              <li><a href="contact.html">Contact & FAQ</a></li>
              <li><a href="${esc(C.links.MEMBER_PORTAL_URL)}">Manage my rewards</a></li>
              <li><a href="privacy.html">Privacy policy</a></li>
              <li><a href="${esc(C.brand.instagram)}">Instagram</a> · <a href="${esc(C.brand.tiktok)}">TikTok</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} ${ph(C.brand.name)}</span>
          <span>Made with extra guac 🥑</span>
        </div>
      </div>
    </footer>
    <div class="mobile-bar"><a class="btn btn--primary" href="menu.html">Order now →</a></div>`;
  }

  /* ---------- Brand text anywhere: <span data-brand="name"> ---------- */
  document.querySelectorAll("[data-brand]").forEach((el) => { el.innerHTML = ph(C.brand[el.dataset.brand] || ""); });

  /* ---------- Menu cards ---------- */
  function buttonFor(item) {
    const href = `order.html?item=${item.id}`;
    if (item.status === "coming") return `<a class="btn btn--gold btn--sm" href="${href}">Notify me 🔔</a>`;
    if (item.status === "soldout") return `<a class="btn btn--sm" href="${href}">Join waitlist</a>`;
    return `<a class="btn btn--primary btn--sm" href="${href}">Order →</a>`;
  }
  function card(item) {
    const b = CAT.badges[item.status];
    return `<article class="card">
      <div class="card__art card__art--${item.tint || "gold"}" aria-hidden="true"><span>${item.emoji}</span></div>
      ${b ? `<span class="badge ${b.cls}">${b.text}</span>` : ""}
      <h3>${ph(item.name)}</h3>
      <p>${ph(item.line)}</p>
      <div class="card__foot"><span class="card__price">${ph(item.price)}</span>${buttonFor(item)}</div>
    </article>`;
  }
  window.SITE.card = card;
  document.querySelectorAll("[data-menu-row]").forEach((row) => {
    const groups = row.dataset.menuRow.split(",");
    row.innerHTML = CAT.items.filter((i) => groups.includes(i.group)).map(card).join("");
  });

  /* "You might also like": up to 3 cards */
  document.querySelectorAll("[data-also-like]").forEach((el) => {
    const item = CAT.get(el.dataset.alsoLike);
    const ids = (item && item.also) || ["bowl", "burrito", "tacos"];
    el.innerHTML = ids.slice(0, 3).map((id) => CAT.get(id)).filter(Boolean).map(card).join("");
  });

  /* Wrap [[...]] in static HTML text nodes marked data-ph */
  document.querySelectorAll("[data-ph]").forEach((el) => { el.innerHTML = ph(el.textContent); });
})();
