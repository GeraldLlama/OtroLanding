# Event Flyer — Bold Minimal with Organic Pattern

A high-impact, editorial-inspired landing page built strictly with **Vanilla HTML5, CSS3, and JavaScript (ES6+)**. This project translates the bold verticality and asymmetric layout of a print event flyer into a modern, responsive, and accessible digital web experience.

---

## 🎨 Design Philosophy & System

* **Visual Direction**: `modern-minimal-editorial`
* **Hierarchy**: `Headline (H1) > Event Wordmark & Year > Logos/Partners > Date & Location Metadata > CTA`
* **Layout Composition**: Asymmetric split (approx. 60–65% content on the left, 35–40% organic linework pattern on the right bleeding off canvas edges).
* **Whitespace**: Abundant, intentional negative space acting as a core structural element.
* **Palette**:
  * **Navy (`#1B2A6B`)**: Primary headlines, bold typography, location badge, brand marks.
  * **Orange (`#F47C20`)**: Date badge, dominant year numeral (`2026`), organic linework accent.
  * **Coral (`#E94B4B`)**: Secondary wordmark accents, interactive CTA button, organic linework accent.
  * **Lavender (`#A9A8E8`)**: Linear organic pattern curves and waves.
  * **Sky Blue (`#4FA8D8`)**: Auxiliary accent, keyboard focus indicator ring (`:focus-visible`).
  * **White (`#FFFFFF`)**: Dominant clean canvas background.

---

## 🚀 Tech Stack & Restrictions

* **HTML5**: Semantic elements (`<header>`, `<main>`, `<section>`, `<h1>`, `<time>`, `<address>`, `<button>`).
* **CSS3**: CSS Custom Properties (tokens), CSS Grid, Flexbox, `clamp()` fluid typography, and `@media (prefers-reduced-motion: reduce)`.
* **JavaScript (Vanilla ES6+)**: Lightweight accessible modal controller, dynamic calendar `.ics` export, and toast notification system.
* **No External Dependencies**: Zero npm dependencies, no CSS frameworks (Tailwind, Bootstrap), no icon fonts, no heavy runtimes.

---

## 📁 Project Structure

```text
c:\Users\Usuario\Documents\GitHub\OtroLanding/
├── index.html              # Main semantic document & inline SVG organic pattern
├── css/
│   └── styles.css          # Design tokens, asymmetric grid, fluid typography, BEM-light
├── js/
│   └── main.js             # Vanilla JS for modal, .ics export, and micro-interactions
├── assets/
│   ├── icons/
│   │   ├── calendar.svg    # Vector calendar icon
│   │   └── location.svg    # Vector location icon
│   ├── logos/
│   │   ├── kinetic-labs.svg # Partner mark
│   │   └── studio-forma.svg # Partner mark
│   └── images/
└── README.md               # Project documentation & customization guide
```

---

## 🖥️ How to Run

You can run this project simply by opening `index.html` directly in any modern web browser:

1. Double-click `index.html`, or
2. Use any static file server:
   ```bash
   # Python 3
   python -m http.server 3000
   ```
   Then open `http://localhost:3000` in your browser.

---

## ⚙️ Customization Guide

### 1. Changing Event Headline, Date, and Location
Open `index.html`:
* **Headline**: Modify the `<h1>` inside `.hero__headline`.
* **Wordmark & Year**: Modify `.event-lockup__line-primary`, `.event-lockup__line-secondary`, and `.event-lockup__year`.
* **Date & Location**: Update `.info-pill--date time` and `.info-pill--location address`.

### 2. Updating Event Metadata for Scripts & Calendar Export
Open `js/main.js` and edit the `eventConfig` object:
```javascript
const eventConfig = {
  title: 'Your Event Name 2026',
  description: 'Your event description goes here.',
  year: '2026',
  startDate: '2026-09-20T09:00:00',
  endDate: '2026-09-20T19:00:00',
  location: 'City, Country',
  organizer: 'Your Brand / Partner'
};
```

### 3. Modifying Color Tokens
Open `css/styles.css` and adjust values under `:root`:
```css
:root {
  --color-navy: #1B2A6B;
  --color-orange: #F47C20;
  --color-coral: #E94B4B;
  --color-lavender: #A9A8E8;
  --color-sky-blue: #4FA8D8;
  --color-white: #FFFFFF;
}
```

---

## ♿ Accessibility Features

* **Keyboard Navigation**: Full tab ordering, explicit `:focus-visible` with high-contrast ring.
* **Modal Accessibility**: Traps focus inside the dialog when open and closes cleanly with `Escape`.
* **Screen Reader Friendly**: Pure decorative SVG linework tagged with `aria-hidden="true"`, semantic landmarks, and descriptive button attributes.
* **Motion Preferences**: Respects `prefers-reduced-motion: reduce` by disabling non-essential transitions and animations.
