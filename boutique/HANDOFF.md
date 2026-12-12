# Handoff: women's clothing boutique (unbranded template)

A small, modern, Gen Z women's clothing boutique site. It has **no name or brand**. Palette: cherry red, baby pink, butter yellow and chocolate brown, with Instrument Serif italics, Archivo, polaroid product cards and a checkerboard band. Static HTML/CSS/vanilla JS with no build step: deploy the `boutique/` folder to any static host.

## Files

| File | What it is |
|---|---|
| `js/site-config.js` | **Every** outside ID and link (form inboxes, store, product links, scheduler, gift cards, map, email lists) plus brand facts. `demoMode: true` lets forms pretend to send while IDs are placeholders. |
| `js/catalog.js` | Every product: name, category, price, status badge, vibes, drawn garment stand-in. Change a price here once. |
| `css/styles.css` | Colors and fonts as variables at the top. |
| `js/main.js` | Header, footer, product cards, vibe filter, fit builder, "you might also like". |
| `js/forms.js` | Lead-capture-first form engine (same as the restaurant site). |

## Business model per offer

| Offer | Model | Main button | Flow |
|---|---|---|---|
| Products | Products | Shop it | Straight to the product's store link. Email is captured at the store's checkout. Sold out → waitlist form, coming soon → notify-me form (`waitlist.html?item=<id>`). |
| Styling session | Appointment booking | Book a session | Contact details saved (`started`) → occasion, type, sizes → saved (`completed`) → `{{SCHEDULER_URL_STYLING}}`, pre-filled |
| Shopping party | Consultation first | Plan a party | Contact details → date, guests, occasion → "We'll reply within [[RESPONSE TIME]]". No public checkout; deposit link sent by email. |
| VIP list | Free membership | Join the VIP list | Contact details → sizes, vibes, birthday → welcome message |
| Gift cards | Products | Buy a gift card | `{{GIFT_CARD_URL}}` |

Pages: `index`, `shop` (filter by vibe; `?vibe=y2k` works), `styling`, `parties`, `vip`, `waitlist`, `about`, `visit` (contact, map, FAQ), `privacy`.

## Still on hold

**Business facts (`[[...]]`):** boutique name, tagline, contact email, phone, address, hours, response time, store/checkout tool, Instagram/TikTok, size range, return policy, every product name and price (the names are samples), next-drop piece, styling length/price/cancellation rule/payment note, party max guests/perk/price/deposit rule, VIP perk, mission, story, values, photos, privacy tool names and date.

**Integrations (`{{...}}`):** `FORMSPREE_STYLING_ID`, `FORMSPREE_PARTY_ID`, `FORMSPREE_VIP_ID`, `FORMSPREE_WAITLIST_ID`, `FORMSPREE_CONTACT_ID`, `STORE_URL`, `GIFT_CARD_URL`, `SCHEDULER_URL_STYLING`, `MEMBER_PORTAL_URL`, `MAP_EMBED_URL`, `EMAIL_LIST_ID`, `EMAIL_LIST_UNFINISHED`, and the 10 `PRODUCT_*_URL` links.

**Design assets:** logo (the dashed "logo" circle) and real product photos. The drawn garments are stand-ins.

**Needs your email tool:** 24-hour and 3-day reminders for sign-ups that are `started` but never `completed`.

## Before launch

Set `demoMode: false`, search the folder for `[[` and `{{`, and run the master prompt's launch checklist.
