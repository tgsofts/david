# 🏪 david POS — Simple Local-First Point of Sale

**david** is a fast, lightweight, offline-first Point of Sale (POS) web application built by **tgsofts**. Named after my father who ran a neighborhood grocery store, it is designed to give small business owners exactly what they need at the counter: big buttons, clear fonts, sweet audio feedback, and zero cloud lock-in.

🔗 **Live App:** https://github.io

---

## ✨ Key Features

* **100% Local & Offline-First:** All data (products, families, sales history) is saved locally in the browser (`localStorage` under `david_pos_v1`). Zero server dependency.
* **Instant Multilingual UI:** One-tap switching between **English (`EN`)**, **Hindi (`हिंदी`)**, and **Chinese (`中文`)**.
* **Smart Input & Touch Numpad:**
  * **Barcode Lookup:** Scan or enter a barcode (e.g., `101`) to add the item with its family discount applied automatically.
  * **Quick General Item:** Type any price and press `Enter` (or click `💵 Price` to force price mode even if a barcode matches).
  * **Instant Multiplier:** Type `*3` + `Enter` to multiply the latest item in the cart.
* **Latest-First Cart:** Newly added items always appear at the top of `Current Sale` with a green highlight.
* **Merchant Margin Check:** A dedicated *"How much does this cost me?"* button reveals the cart's total cost and net profit margin on the spot.
* **JSON Backup & Restore:** Full database export and import via `.json` files.
* **Lifetime Licensing System:** Client-side activation modal checked against `allowed.json` ($19 one-time payment via Bit to `+972-525914007` with direct WhatsApp confirmation and friend-sharing links).

---

## 📁 Project Architecture (8 Modular Files)

Built in pure, dependency-free Vanilla HTML/CSS/JS for instant loading and seamless GitHub Pages hosting:

1. `index.html` — Main POS layout, smart input/numpad, cart panel, footer, and modals (Families, Products, Family Picker, Help, License).
2. `style.css` — Clean Monday-inspired color palette (`#f6f7fb`, `#0073ea`, `#00ca72`, `#e2445c`), large typography, and responsive grid layout.
3. `audio-i18n.js` — Web Audio API synthesizer (`tap`, `beep`, `cash` chimes) and full UI + Help translations for `en`, `hi`, and `zh`.
4. `storage.js` — `localStorage` persistence (`david_pos_v1`), default seed data (`Drinks`, `Bakery`, `Snacks`), and JSON export/import handlers.
5. `cart.js` — Smart input parser, barcode vs. price resolution, `*N` multiplier, latest-first cart rendering, cost/margin toggle, and checkout flow.
6. `modals.js` — CRUD management for Product Families (with automatic discount inheritance) and Products, plus quick-pick family modal.
7. `license.js` — Paywall modal, activation code verification against `allowed.json` (plus `TGSOFTS-ADMIN` local fallback), and WhatsApp API helpers.
8. `allowed.json` — Whitelist JSON file containing valid customer activation codes.

---

## 🧠 Quick Context & Conventions (For Future AI / Dev Sessions)

* **Style & Architecture:** Keep files small, modular, and dependency-free (no build step, works directly on GitHub Pages).
* **Data Schema (`db` in `storage.js`):**
  * `families`: `[{ id, name, buyPrice, sellPrice, discount }]`
  * `products`: `[{ barcode, name, familyId, buyPrice, sellPrice }]`
  * `salesHistory`: `[{ id, date, total, cost, items }]`
* **License Flow:** Customers pay $19 via Bit (`0525914007`), click the WhatsApp button (`requestCodeOnWhatsApp`), and receive a code added manually to `allowed.json`.

---

## 🚀 Future Roadmap

- [ ] **Currency Selector:** Quick header toggle (`$`, `₪`, `₹`, `¥`, `€`).
- [ ] **Daily Sales & Profit Report:** Modal reading `db.salesHistory` to summarize daily revenue, cost, and profit.
- [ ] **Print / PDF Receipt:** Lightweight browser print view (`window.print()`) formatted for 80mm thermal printers or PDF.
- [ ] **Cash Change Calculator:** Optional cash tendered input on checkout to display change due.

---

## 👨‍💻 Author & Support

Built by **tgsofts**  
📧 Email: `tziongvili@gmail.com`  
💬 Lifetime License ($19 via Bit): `+972-525914007`
