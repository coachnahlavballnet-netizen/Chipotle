# Handoff: fast-casual restaurant site (unbranded template)

A modern, Gen Z fast-casual restaurant site. The layout follows a big-chain burrito-shop homepage, and the look is Pinterest-inspired (kraft paper, tall stacked headlines, marker scribbles, sticker badges). It has **no name or brand**: every business fact is a visible `[[PLACEHOLDER]]`, and every outside service is a `{{PLACEHOLDER}}`.

Static HTML/CSS/vanilla JS, so it runs on any free static host (Vercel, Netlify, GitHub Pages). No build step.

## Files

| File | What it is |
|---|---|
| `js/site-config.js` | **Every** outside ID and link, plus brand name, contact info and response time. `demoMode: true` makes forms pretend to send while IDs are placeholders. |
| `js/catalog.js` | Every menu card: name, emoji, one-liner, price, status badge, "you might also like" picks. Change a price here once. |
| `css/styles.css` | All colors and fonts are variables at the top (`--espresso`, `--chili`, `--gold`, `--avocado`, `--kraft`). |
| `js/main.js` | Shared header (scrolling text banner, nav), footer, mobile "Order now" bar, menu card rendering. |
| `js/forms.js` | Lead-capture-first form engine (see below). |

## Pages and business model per offer

| Page | Model | Main button | Hand-off |
|---|---|---|---|
| `index.html` | — | Order now | Menu rows, ingredient grid, featured drop, flowchart, catering/group cards, notify-me |
| `menu.html` | Products | Order → | Each card → `order.html?item=<id>` |
| `order.html?item=<id>` | Products (one sign-up page per item, link decides the item) | Go to checkout | `SITE_CONFIG.checkout["<item>+chips+drink"]`, pre-filled with name/email. Coming-soon items show a notify-me form instead. |
| `catering.html` | Quote | Request my quote | "We'll send your quote within [[RESPONSE TIME]]" → deposit link by email after they accept |
| `group-order.html` | Lead then outside link | Start the group order | `{{GROUP_ORDER_URL}}`, pre-filled |
| `rewards.html` | Free membership | Join rewards | Welcome message; member portal link in footer |
| `about.html` | — | Come hungry | Story/values (all placeholders, no invented facts) |
| `contact.html` | — | Send it | Contact form + FAQ + map |
| `privacy.html` | — | — | What's collected, who receives it |

## How the forms work

1. Step 1 asks for first name, last name, email and phone. It's sent right away to the form inbox with `status: started`.
2. Step 2 asks the offer's own questions (upsells, event details, and so on), plus "Who referred you?" with a "Have a referral code instead?" link.
3. Then everything is sent again with `status: completed`, plus page name, `utm_source`, `utm_campaign` and referral.
4. Then the hand-off: checkout or outside link (pre-filled `?first_name=&last_name=&email=&phone=`) or a "what happens next" message.
5. If a send fails, you see "That didn't go through. Please try again, or email [[CONTACT EMAIL]]." Nothing redirects and nothing is cleared.
6. Links like `order.html?item=bowl&first_name=Sam&email=...` come back already filled in, for reminder emails. `?ref=CODE` fills the referral code box.

Upsells: at most two (chips, drink). Each combination has its own checkout link in `site-config.js`.

## Still on hold (fill before launch)

**Business facts (`[[...]]`):** brand name, tagline, contact email, phone, address, hours, response time, checkout tool name, Instagram/TikTok URLs, all menu prices, chips/drink add-on prices, limited-time item name and description, family meal serving size, catering min/max people, price per person, notice period, group order meal limit, rewards perks, mission, three values, story, team photo, allergen info, privacy tool names and date.

**Integrations (`{{...}}`):** `FORMSPREE_ORDER_ID`, `FORMSPREE_CATERING_ID`, `FORMSPREE_GROUP_ID`, `FORMSPREE_REWARDS_ID`, `FORMSPREE_CONTACT_ID`, `FORMSPREE_NOTIFY_ID`, `GROUP_ORDER_URL`, `MEMBER_PORTAL_URL`, `MAP_EMBED_URL`, `EMAIL_LIST_ID`, `EMAIL_LIST_UNFINISHED`, and the 23 `CHECKOUT_*_URL` links.

**Design assets:** logo (the round "your logo" sticker in the header), real food and team photos. Emoji stand in for photos for now.

**Not built yet (needs your email tool):** the 24-hour and 3-day "unfinished sign-up" reminders. Set this up as an automation in your email tool for leads that are `started` but never `completed`.

## Before launch

- Set `demoMode: false` in `js/site-config.js`.
- Search the repo for `[[` and `{{`. Nothing should be left.
- Replace the ingredient list on the home page with the real menu.
- Run the launch checklist from the master prompt (Section 12).
