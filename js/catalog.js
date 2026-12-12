/* =====================================================================
   CATALOG — every product card's text, price, status and vibe lives here.
   status: "live" | "new" | "low" | "soldout" | "coming"
   vibes:  used by the "Shop the vibe" filters
   Names and prices are sample placeholders: swap in your real pieces.
   ===================================================================== */
window.CATALOG = {
  items: [
    { id: "slip-dress", shape: "dress", color: "cherry", name: "Satin slip dress", cat: "Dresses",
      price: "[[PRICE: Slip dress]]", status: "new", vibes: ["night-out", "soft-girl"] },
    { id: "baby-tee", shape: "tee", color: "pink", name: "Baby tee", cat: "Tops",
      price: "[[PRICE: Baby tee]]", status: "live", vibes: ["y2k", "everyday"] },
    { id: "wide-leg", shape: "jeans", color: "denim", name: "Wide-leg jeans", cat: "Bottoms",
      price: "[[PRICE: Wide-leg jeans]]", status: "low", vibes: ["everyday", "y2k"] },
    { id: "cardigan", shape: "cardigan", color: "butter", name: "Cropped cardigan", cat: "Tops",
      price: "[[PRICE: Cardigan]]", status: "live", vibes: ["soft-girl", "everyday"] },
    { id: "mini-skirt", shape: "skirt", color: "check", name: "Gingham mini skirt", cat: "Bottoms",
      price: "[[PRICE: Mini skirt]]", status: "new", vibes: ["soft-girl", "y2k"] },
    { id: "set", shape: "set", color: "sage", name: "Knit matching set", cat: "Sets",
      price: "[[PRICE: Matching set]]", status: "soldout", vibes: ["everyday", "soft-girl"] },
    { id: "bag", shape: "bag", color: "choc", name: "Shoulder bag", cat: "Accessories",
      price: "[[PRICE: Shoulder bag]]", status: "live", vibes: ["night-out", "everyday"] },
    { id: "earrings", shape: "earrings", color: "butter", name: "Statement earrings", cat: "Accessories",
      price: "[[PRICE: Earrings]]", status: "live", vibes: ["night-out", "y2k"] },
    { id: "blazer", shape: "blazer", color: "choc", name: "Oversized blazer", cat: "Tops",
      price: "[[PRICE: Blazer]]", status: "live", vibes: ["office", "night-out"] },
    { id: "maxi", shape: "dress", color: "pink", name: "[[NEXT DROP: piece name]]", cat: "Dresses",
      price: "[[PRICE: Next drop]]", status: "coming", vibes: ["soft-girl"] },
  ],

  vibes: [
    { id: "all", label: "Everything ✦" },
    { id: "night-out", label: "Night out" },
    { id: "soft-girl", label: "Soft girl" },
    { id: "y2k", label: "Y2K" },
    { id: "everyday", label: "Everyday" },
    { id: "office", label: "Office-ish" },
  ],

  badges: {
    live: null,
    new: { text: "New in", cls: "badge--new" },
    low: { text: "Almost gone", cls: "badge--low" },
    soldout: { text: "Sold out", cls: "badge--sold" },
    coming: { text: "Dropping soon", cls: "badge--coming" },
  },

  /* Simple drawn garments (stand-ins until you have real photos). */
  shapes: {
    dress: '<path d="M40 12h20l-2 20 20 58H22l20-58z"/><path d="M42 12l-3-8M58 12l3-8" fill="none"/>',
    tee: '<path d="M30 20l12-6q8 8 16 0l12 6 14 14-10 8-6-6v46H32V36l-6 6-10-8z"/>',
    jeans: '<path d="M30 10h40l5 82H56l-6-50-6 50H25z"/><path d="M30 20h40" fill="none"/>',
    cardigan: '<path d="M32 18l10-4h16l10 4 16 40-9 4-9-24v44H34V38l-9 24-9-4z"/><path d="M50 16v66" fill="none"/><circle cx="50" cy="34" r="2"/><circle cx="50" cy="48" r="2"/><circle cx="50" cy="62" r="2"/>',
    skirt: '<path d="M34 22h32l16 58H18z"/><path d="M34 30h32" fill="none"/>',
    set: '<path d="M32 10h36l4 30H28z"/><path d="M34 48h32l12 42H22z"/>',
    bag: '<path d="M38 44q12-34 24 0" fill="none"/><path d="M24 42h52l-5 44H29z"/>',
    earrings: '<circle cx="34" cy="22" r="4"/><path d="M34 26l-12 30 12 18 12-18z"/><circle cx="66" cy="22" r="4"/><path d="M66 26l-12 30 12 18 12-18z"/>',
    blazer: '<path d="M30 16l20 22 20-22 16 8 4 66H70V52H30v38H10l4-66z"/><path d="M50 38v28" fill="none"/>',
    gift: '<rect x="18" y="34" width="64" height="48" rx="4"/><path d="M18 50h64M50 34v48" fill="none"/><path d="M50 34q-16-22-20-4 6 4 20 4 14 0 20-4-4-18-20 4" fill="none"/>',
  },

  get(id) { return this.items.find((i) => i.id === id); },
};
