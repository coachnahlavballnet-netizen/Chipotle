/* =====================================================================
   CATALOG — every menu card's text, price and status lives here, so a
   price change happens in one place.
   status: "live" | "new" | "digital" | "coming" | "soldout"
   ===================================================================== */
window.CATALOG = {
  items: [
    { id: "drop", group: "drop", emoji: "🔥", name: "[[LIMITED-TIME ITEM]]",
      line: "[[LIMITED-TIME DESCRIPTION]]", price: "[[PRICE: Limited-time item]]",
      status: "coming", also: ["bowl", "burrito", "tacos"] },

    { id: "bowl", group: "mains", emoji: "🥙", name: "Bowl", tint: "gold",
      line: "Rice, beans, your protein, every topping you want.",
      price: "[[PRICE: Bowl]]", status: "live", upsell: true, also: ["chips", "salad", "family"] },
    { id: "burrito", group: "mains", emoji: "🌯", name: "Burrito", tint: "chili",
      line: "The whole bowl, wrapped up and ready to go.",
      price: "[[PRICE: Burrito]]", status: "live", upsell: true, also: ["chips", "bowl", "quesadilla"] },
    { id: "tacos", group: "mains", emoji: "🌮", name: "Tacos", tint: "avocado",
      line: "Soft or crispy. Three to a plate.",
      price: "[[PRICE: Tacos]]", status: "live", upsell: true, also: ["chips", "burrito", "bowl"] },
    { id: "quesadilla", group: "mains", emoji: "🧀", name: "Quesadilla", tint: "gold",
      line: "Melty, crispy, with three dips on the side.",
      price: "[[PRICE: Quesadilla]]", status: "digital", upsell: true, also: ["chips", "tacos", "bowl"] },
    { id: "salad", group: "mains", emoji: "🥗", name: "Salad", tint: "avocado",
      line: "Crunchy greens with all the bowl fixings.",
      price: "[[PRICE: Salad]]", status: "live", upsell: true, also: ["bowl", "chips", "tacos"] },
    { id: "protein", group: "mains", emoji: "💪", name: "High-Protein Menu", tint: "chili",
      line: "Double protein, built for after practice.",
      price: "[[PRICE: High-protein]]", status: "new", also: ["bowl", "salad", "burrito"],
      orderAs: "bowl" },

    { id: "kids", group: "more", emoji: "🧒", name: "Kid's Meal", tint: "gold",
      line: "Small plate, build-your-own, juice on the side.",
      price: "[[PRICE: Kid's meal]]", status: "live", also: ["chips", "family", "tacos"] },
    { id: "chips", group: "more", emoji: "🥑", name: "Chips & Dip", tint: "avocado",
      line: "Warm chips with guac, queso or salsa.",
      price: "[[PRICE: Chips & dip]]", status: "live", also: ["bowl", "burrito", "tacos"] },
    { id: "family", group: "more", emoji: "🍽️", name: "Family Meal", tint: "chili",
      line: "Serves [[FAMILY MEAL SERVES]] people. Build it like a bowl.",
      price: "[[PRICE: Family meal]]", status: "digital", also: ["chips", "kids", "bowl"] },
  ],

  upsells: [
    { key: "chips", label: "Add chips & dip?", price: "[[PRICE: Chips add-on]]" },
    { key: "drink", label: "Add a drink?", price: "[[PRICE: Drink add-on]]" },
  ],

  badges: {
    live: null,
    new: { text: "New", cls: "badge--new" },
    digital: { text: "Online only", cls: "badge--digital" },
    coming: { text: "Coming soon", cls: "badge--coming" },
    soldout: { text: "Sold out", cls: "badge--soldout" },
  },

  get(id) { return this.items.find((i) => i.id === id); },
};
