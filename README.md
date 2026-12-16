# LootDrop

A demo game-credit storefront built with plain HTML, CSS and JavaScript.

LootDrop is a static storefront for game credits, bundles, skins and limited drops across 24 games, with prices in Philippine pesos (₱). Payments are simulated, so nothing is charged and no bank is contacted. Everything runs in the browser — there is no backend, no database and no build step.

This is a class/finals project, not a real shop.

## What's real and what's simulated

| Real | Simulated |
| --- | --- |
| Every layout, animation and interaction, written by hand in HTML/CSS/JS | Payments and QR codes — no money moves and no bank is contacted |
| Accounts, cart, orders, points and reviews, stored in the browser's `localStorage` | Prices, stock, discounts and reviews — all made up for the demo |
| Game links, which open the official stores | The support chat assistant "Dottie" — a scripted, rule-based bot, not a live AI |

LootDrop is not connected to any game publisher. Game names are used only to describe products in a student project.

## Features

- 24-game catalog with genre/tag filters and search.
- Per-game item pages showing member and non-member prices.
- Cart grouped by game — one payment per game group.
- Checkout with in-game name, bank picker, generated QR, countdown and receipt.
- LootDrop Plus membership at ₱1,000, which gives a 5% member discount.
- Points: 1 point per ₱20 spent, 100 points = ₱50, plus a ₱100 voucher.
- Profile with order history.
- Reviews page.
- Scripted support chat.
- Optional background music and sound effects, with a synth fallback when audio files are missing.
- Glassmorphism UI with a 3D-ish hero logo and carousel.
- Toast notifications.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home page with hero and carousel |
| `games.html` | Full catalog with filters and search |
| `game.html` | Single game page with its item list |
| `deals.html` | Discounted and out-of-season items |
| `cart.html` | Cart grouped by game |
| `checkout.html` | In-game name, bank picker, QR, countdown, receipt |
| `membership.html` | LootDrop Plus membership |
| `profile.html` | Profile, points and order history |
| `login.html` | Sign in / sign up |
| `reviews.html` | Reviews page |
| `about.html` | About the project |
| `contact.html` | Contact by email and chat |

## Project structure

```text
lootdrop/
├── css/                  Stylesheets
│   ├── base.css          Reset, variables, typography
│   ├── glass.css         Glassmorphism tokens and surfaces
│   ├── components.css    Buttons, cards, toasts, modals
│   └── pages.css         Page-specific layout
├── js/                   Vanilla JavaScript modules
│   ├── data.js           Games, items, banks, demo users, seeded reviews
│   ├── icons.js          Inline SVG icons
│   ├── sounds.js         Music and sound effects
│   ├── store.js          localStorage helpers, cart, points, session
│   ├── app.js            Shared bootstrapping and UI wiring
│   ├── home.js           Home page and carousel
│   ├── games.js          Catalog filters and search
│   ├── game.js           Single game page
│   ├── cart.js           Cart and grouping
│   ├── checkout.js       Checkout form and flow
│   ├── payment.js        QR drawing, countdown, receipt
│   ├── membership.js     LootDrop Plus
│   ├── profile.js        Profile and order history
│   ├── auth.js           Sign in / sign up
│   ├── reviews.js        Reviews
│   ├── deals.js          Deals page
│   └── chat.js           Scripted support chat
├── assets/
│   ├── img/              Placeholder game stills (still1.png–still10.png)
│   └── audio/            Optional lobby.mp3 and sfx/ files
├── mockups/              Design mockups
└── shots/                Screenshots
```

## Running it locally

1. Unzip the project folder.
2. Serve it with a local server and open the address in your browser:
   - `python -m http.server 8000`, then go to http://localhost:8000
   - or use the VS Code Live Server extension
3. Opening `index.html` directly mostly works, but a local server is recommended so audio and browser storage behave properly.

There is no build step, no npm and no dependencies.

## Demo accounts

| Email | Password | Notes |
| --- | --- | --- |
| `playerone@lootdrop.ph` | `Demo@123` | Non-member, 120 points, one past order |
| `lootqueen@lootdrop.ph` | `Loot@2026` | Member, 540 points, two past orders |

## How an order works

1. **Pick your game.** Browse the catalog or search for a title.
2. **Build the cart.** Items group by game automatically.
3. **Enter the in-game name at checkout.** One game per payment.
4. **Pick a bank** — GCash, Maya, GrabPay, BPI, BDO or UnionBank — scan the generated QR and press "I have paid".

The fake QR is drawn on a canvas, and the reference number on the receipt is random.

## Customizing

- Edit `js/data.js` for games, items, banks, demo users and seeded reviews.
- Edit `js/sounds.js` for music and sound-effect paths and volumes.
- Drop your own stills into `assets/img/` (`still1.png`–`still10.png`).
- Optional audio goes in `assets/audio/lobby.mp3` and `assets/audio/sfx/*.mp3`; missing files fall back to synth blips.
- Colors and glass tokens live in `css/base.css` and `css/glass.css`.

## Browser storage

| Key | What it holds |
| --- | --- |
| `ld_users` | Accounts, orders and points |
| `ld_cart` | Cart items |
| `ld_saved` | Items saved for later |
| `ld_recent` | Recently viewed games |
| `ld_reviews` | Submitted reviews |
| `ld_session` | The logged-in user |

Clearing site data resets the demo.

## Tech

- Plain HTML5.
- CSS with custom properties, `backdrop-filter` glass, and grid/flex layout.
- Vanilla JavaScript (ES5/ES6) with IIFE modules.
- Canvas 2D for the QR code.
- Web Audio API for sound.

No frameworks, no build tools.

## Team

- **Ana** — catalog and game write-ups
- **Renz** — front end and the glass design system
- **Jules** — payments flow and support chat

## Disclaimer

LootDrop is a student project made for school. It is not affiliated with any game publisher or bank. All products, prices and reviews are fictional.
