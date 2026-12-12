/* =====================================================================
   SITE CONFIG — every outside ID, link and business fact lives here.
   Swap a {{PLACEHOLDER}} or [[PLACEHOLDER]] for the real value and the
   whole site updates. Search the folder for "{{" and "[[" before launch.
   ===================================================================== */
window.SITE_CONFIG = {
  /* While true, forms whose inbox ID is still a placeholder pretend to
     send (so you can click through the flow). Set to false before launch. */
  demoMode: true,

  brand: {
    name: "[[BOUTIQUE NAME]]",
    tagline: "[[TAGLINE]]",
    email: "[[CONTACT EMAIL]]",
    phone: "[[PHONE]]",
    address: "[[ADDRESS]]",
    hours: "[[HOURS]]",
    responseTime: "[[RESPONSE TIME]]",      // e.g. "within 24 hours"
    checkoutTool: "[[STORE / CHECKOUT TOOL]]", // e.g. "Shopify", "Square"
    instagram: "[[INSTAGRAM URL]]",
    tiktok: "[[TIKTOK URL]]",
    sizeRange: "[[SIZE RANGE]]",            // e.g. "XS–3X"
    returns: "[[RETURN POLICY]]",
  },

  /* Form inboxes (Formspree → your form → Form ID, the part after /f/). */
  forms: {
    STYLING: "{{FORMSPREE_STYLING_ID}}",
    PARTY: "{{FORMSPREE_PARTY_ID}}",
    VIP: "{{FORMSPREE_VIP_ID}}",
    WAITLIST: "{{FORMSPREE_WAITLIST_ID}}",
    CONTACT: "{{FORMSPREE_CONTACT_ID}}",
  },

  links: {
    // Online store home (Shopify/Square → your store URL).
    STORE_URL: "{{STORE_URL}}",
    // Gift card product link in your store.
    GIFT_CARD_URL: "{{GIFT_CARD_URL}}",
    // Scheduler for styling sessions (Calendly/Square Appointments → booking link).
    SCHEDULER_URL_STYLING: "{{SCHEDULER_URL_STYLING}}",
    // Customer account page in your store.
    MEMBER_PORTAL_URL: "{{MEMBER_PORTAL_URL}}",
    // Google Maps → Share → Embed a map → the src="" URL.
    MAP_EMBED_URL: "{{MAP_EMBED_URL}}",
    // Email tool lists (Mailchimp/Kit/Klaviyo → list ID).
    EMAIL_LIST_ID: "{{EMAIL_LIST_ID}}",
    EMAIL_LIST_UNFINISHED: "{{EMAIL_LIST_UNFINISHED}}",
  },

  /* One store link per product (Shopify → product → copy link). */
  products: {
    "slip-dress": "{{PRODUCT_SLIP_DRESS_URL}}",
    "baby-tee": "{{PRODUCT_BABY_TEE_URL}}",
    "wide-leg": "{{PRODUCT_WIDE_LEG_JEANS_URL}}",
    "cardigan": "{{PRODUCT_CARDIGAN_URL}}",
    "mini-skirt": "{{PRODUCT_MINI_SKIRT_URL}}",
    "set": "{{PRODUCT_MATCHING_SET_URL}}",
    "bag": "{{PRODUCT_SHOULDER_BAG_URL}}",
    "earrings": "{{PRODUCT_EARRINGS_URL}}",
    "blazer": "{{PRODUCT_BLAZER_URL}}",
    "maxi": "{{PRODUCT_MAXI_DRESS_URL}}",
  },
};
