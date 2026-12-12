/* =====================================================================
   FORMS — lead capture first, on every form.
   1. Contact details (step 1) are sent right away with status "started".
   2. Offer questions (step 2), then everything is sent again as "completed".
   3. Then the hand-off: checkout link, outside URL, or a "what's next" message.
   A failed send never redirects and never clears what they typed.

   <form data-form="ORDER"            inbox key in SITE_CONFIG.forms
         data-offer="Bowl"            offer name sent with the lead
         data-item="bowl"             (checkout only) base key in SITE_CONFIG.checkout
         data-handoff="checkout"      "checkout" | "url:GROUP_ORDER_URL" | "message">
   ===================================================================== */
(function () {
  const C = window.SITE_CONFIG;
  const { isPlaceholder, esc } = window.SITE;
  const params = new URLSearchParams(location.search);

  /* Remember where people came from for every submission. */
  const source = {
    page: document.title,
    utm_source: params.get("utm_source") || sessionStorage.getItem("utm_source") || "",
    utm_campaign: params.get("utm_campaign") || sessionStorage.getItem("utm_campaign") || "",
  };
  if (params.get("utm_source")) sessionStorage.setItem("utm_source", params.get("utm_source"));
  if (params.get("utm_campaign")) sessionStorage.setItem("utm_campaign", params.get("utm_campaign"));

  async function send(key, payload) {
    const id = C.forms[key];
    if (isPlaceholder(id)) {
      if (C.demoMode) {
        console.info(`[demo] would send to ${id}`, payload);
        await new Promise((r) => setTimeout(r, 500));
        return true;
      }
      return false;
    }
    try {
      const res = await fetch(`https://formspree.io/f/${encodeURIComponent(id)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      return res.ok;
    } catch (e) { return false; }
  }

  const failText = () => `That didn't go through. Please try again, or email ${C.brand.email}.`;

  function collect(form, upto) {
    const data = {};
    const scope = upto ? form.querySelectorAll(`fieldset[data-step="1"] [name]`) : form.querySelectorAll("[name]");
    scope.forEach((el) => {
      if (!el.name || el.disabled) return;
      if (el.type === "checkbox") { if (el.checked) data[el.name] = data[el.name] ? data[el.name] + ", " + el.value : el.value; return; }
      if (el.type === "radio") { if (el.checked) data[el.name] = el.value; return; }
      data[el.name] = el.value.trim();
    });
    return data;
  }

  function validate(fields) {
    let first = null;
    fields.forEach((el) => {
      const ok = el.checkValidity();
      el.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !first) first = el;
    });
    if (first) { first.reportValidity(); first.focus(); }
    return !first;
  }

  function showMsg(form, kind, html) {
    const box = form.querySelector(".form-msg");
    box.className = `form-msg msg msg--${kind}`;
    box.innerHTML = html;
    box.hidden = false;
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function busy(btn, on) {
    if (!btn) return;
    if (on) { btn.dataset.label = btn.innerHTML; btn.innerHTML = "Sending…"; btn.disabled = true; }
    else { btn.innerHTML = btn.dataset.label || btn.innerHTML; btn.disabled = false; }
  }

  function prefillQuery(d) {
    const q = new URLSearchParams();
    if (d.first_name) q.set("first_name", d.first_name);
    if (d.last_name) q.set("last_name", d.last_name);
    if (d.email) q.set("email", d.email);
    if (d.phone) q.set("phone", d.phone);
    return q.toString();
  }

  function setup(form) {
    const key = form.dataset.form;
    const steps = [...form.querySelectorAll("fieldset[data-step]")];
    const bar = form.querySelectorAll(".steps span");
    let leadSent = false;

    /* Pre-fill from the link (reminder emails) or from earlier on this visit. */
    const saved = JSON.parse(sessionStorage.getItem("lead") || "{}");
    ["first_name", "last_name", "email", "phone"].forEach((n) => {
      const el = form.querySelector(`[name="${n}"]`);
      if (el && !el.value) el.value = params.get(n) || saved[n] || "";
    });

    /* Referral: "Have a code instead?" + ?ref=CODE */
    const codeBtn = form.querySelector("[data-show-code]");
    const codeWrap = form.querySelector("[data-code-wrap]");
    if (codeBtn && codeWrap) {
      codeBtn.addEventListener("click", () => { codeWrap.hidden = false; codeBtn.hidden = true; codeWrap.querySelector("input").focus(); });
      if (params.get("ref")) { codeWrap.hidden = false; codeBtn.hidden = true; codeWrap.querySelector("input").value = params.get("ref"); }
    }

    function goTo(n) {
      steps.forEach((s, i) => (s.hidden = i !== n));
      bar.forEach((b, i) => b.classList.toggle("on", i <= n));
      const first = steps[n].querySelector("input, select, textarea");
      if (first) first.focus({ preventScroll: true });
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    /* Step 1 → save the lead right away */
    form.querySelectorAll("[data-next-step]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        const fs = steps[0];
        if (!validate([...fs.querySelectorAll("[name]")])) return;
        const d = collect(form, true);
        sessionStorage.setItem("lead", JSON.stringify(d));
        busy(btn, true);
        const ok = await send(key, { ...d, ...source, offer: form.dataset.offer, status: "started" });
        busy(btn, false);
        if (!ok) return showMsg(form, "error", esc(failText()));
        leadSent = true;
        form.querySelector(".form-msg").hidden = true;
        goTo(1);
      })
    );
    form.querySelectorAll("[data-prev-step]").forEach((btn) => btn.addEventListener("click", () => goTo(0)));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validate([...form.querySelectorAll("[name]")])) return;
      const d = collect(form);
      sessionStorage.setItem("lead", JSON.stringify({ first_name: d.first_name, last_name: d.last_name, email: d.email, phone: d.phone }));
      const btn = form.querySelector('[type="submit"]');

      /* Single-step forms: still save the lead first with status "started". */
      busy(btn, true);
      let ok = true;
      if (!leadSent && steps.length < 2) ok = await send(key, { ...d, ...source, offer: form.dataset.offer, status: "started" });
      if (ok) ok = await send(key, { ...d, ...source, offer: form.dataset.offer, status: "completed" });
      busy(btn, false);
      if (!ok) return showMsg(form, "error", esc(failText()));

      handoff(form, d);
    });
  }

  function handoff(form, d) {
    const mode = form.dataset.handoff || "message";
    const success = form.querySelector("[data-success]");
    const successText = success ? success.innerHTML : "Got it! We'll be in touch.";

    let url = null, slot = null;
    if (mode === "checkout") {
      const addons = [...form.querySelectorAll("[data-upsell]:checked")].map((el) => el.dataset.upsell).sort();
      slot = [form.dataset.item, ...addons].join("+");
      url = C.checkout[slot];
    } else if (mode.startsWith("url:")) {
      slot = mode.slice(4);
      url = C.links[slot];
    }

    if (!url) { showMsg(form, "ok", successText); form.reset(); return; }

    if (isPlaceholder(url)) {
      showMsg(form, "info", `${successText}<br><br><strong>Preview mode:</strong> next, people go to <code>${esc(url)}</code> with their name and email filled in. Add the real link in <code>js/site-config.js</code>.`);
      return;
    }
    showMsg(form, "ok", successText);
    const q = prefillQuery(d);
    setTimeout(() => { location.href = url + (url.includes("?") ? "&" : "?") + q; }, 1000);
  }

  document.querySelectorAll("form[data-form]").forEach(setup);
})();
