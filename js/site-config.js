/* =====================================================================
   SITE CONFIG — every outside ID, link and business fact lives here.
   Swap a {{PLACEHOLDER}} or [[PLACEHOLDER]] for the real value and the
   whole site updates. Search the repo for "{{" and "[[" before launch.
   ===================================================================== */
window.SITE_CONFIG = {
  /* While true, forms whose inbox ID is still a placeholder pretend to
     send (so you can click through the flow). Set to false before launch. */
  demoMode: true,

  brand: {
    name: "[[BRAND NAME]]",
    tagline: "[[TAGLINE]]",
    email: "[[CONTACT EMAIL]]",
    phone: "[[PHONE]]",
    address: "[[ADDRESS]]",
    hours: "[[HOURS]]",
    responseTime: "[[RESPONSE TIME]]",      // e.g. "within 24 hours"
    checkoutTool: "[[CHECKOUT TOOL]]",      // e.g. "Toast", "Square"
    instagram: "[[INSTAGRAM URL]]",
    tiktok: "[[TIKTOK URL]]",
  },

  /* Form inboxes (Formspree → dashboard → your form → "Form ID", the part
     after https://formspree.io/f/). One inbox per offer. */
  forms: {
    ORDER: "{{FORMSPREE_ORDER_ID}}",
    CATERING: "{{FORMSPREE_CATERING_ID}}",
    GROUP: "{{FORMSPREE_GROUP_ID}}",
    REWARDS: "{{FORMSPREE_REWARDS_ID}}",
    CONTACT: "{{FORMSPREE_CONTACT_ID}}",
    NOTIFY: "{{FORMSPREE_NOTIFY_ID}}",
  },

  links: {
    // Group ordering link from your ordering tool (Toast/Square/Olo → Group order).
    GROUP_ORDER_URL: "{{GROUP_ORDER_URL}}",
    // Rewards app / member portal.
    MEMBER_PORTAL_URL: "{{MEMBER_PORTAL_URL}}",
    // Google Maps → Share → Embed a map → copy the src="" URL.
    MAP_EMBED_URL: "{{MAP_EMBED_URL}}",
    // Email tool lists (Mailchimp/Kit/Brevo → Audience → list ID).
    EMAIL_LIST_ID: "{{EMAIL_LIST_ID}}",
    EMAIL_LIST_UNFINISHED: "{{EMAIL_LIST_UNFINISHED}}",
  },

  /* Checkout links: one per item or item + add-on combination, so you
     always know what was bought. From your ordering tool's item links. */
  checkout: {
    "bowl": "{{CHECKOUT_BOWL_URL}}",
    "bowl+chips": "{{CHECKOUT_BOWL_PLUS_CHIPS_URL}}",
    "bowl+drink": "{{CHECKOUT_BOWL_PLUS_DRINK_URL}}",
    "bowl+chips+drink": "{{CHECKOUT_BOWL_PLUS_CHIPS_PLUS_DRINK_URL}}",
    "burrito": "{{CHECKOUT_BURRITO_URL}}",
    "burrito+chips": "{{CHECKOUT_BURRITO_PLUS_CHIPS_URL}}",
    "burrito+drink": "{{CHECKOUT_BURRITO_PLUS_DRINK_URL}}",
    "burrito+chips+drink": "{{CHECKOUT_BURRITO_PLUS_CHIPS_PLUS_DRINK_URL}}",
    "tacos": "{{CHECKOUT_TACOS_URL}}",
    "tacos+chips": "{{CHECKOUT_TACOS_PLUS_CHIPS_URL}}",
    "tacos+drink": "{{CHECKOUT_TACOS_PLUS_DRINK_URL}}",
    "tacos+chips+drink": "{{CHECKOUT_TACOS_PLUS_CHIPS_PLUS_DRINK_URL}}",
    "quesadilla": "{{CHECKOUT_QUESADILLA_URL}}",
    "quesadilla+chips": "{{CHECKOUT_QUESADILLA_PLUS_CHIPS_URL}}",
    "quesadilla+drink": "{{CHECKOUT_QUESADILLA_PLUS_DRINK_URL}}",
    "quesadilla+chips+drink": "{{CHECKOUT_QUESADILLA_PLUS_CHIPS_PLUS_DRINK_URL}}",
    "salad": "{{CHECKOUT_SALAD_URL}}",
    "salad+chips": "{{CHECKOUT_SALAD_PLUS_CHIPS_URL}}",
    "salad+drink": "{{CHECKOUT_SALAD_PLUS_DRINK_URL}}",
    "salad+chips+drink": "{{CHECKOUT_SALAD_PLUS_CHIPS_PLUS_DRINK_URL}}",
    "kids": "{{CHECKOUT_KIDS_MEAL_URL}}",
    "chips": "{{CHECKOUT_CHIPS_DIP_URL}}",
    "family": "{{CHECKOUT_FAMILY_MEAL_URL}}",
  },
};
