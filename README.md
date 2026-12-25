# Alkenani World

A large, multi-section landing page — articles, gallery, features, testimonials, team, services, skills, events, pricing, videos, stats, and a discount form — built with HTML, CSS, and a touch of JavaScript for animated skill bars and counters.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

**Live demo:** https://alkenani-world.netlify.app/

![Alkenani World landing section](docs/screenshot.svg)

## Sections

- **Header** — navigation with a mega menu
- **Landing** — hero with illustration and animated scroll-down arrow
- **Articles** — article cards with read-more links
- **Gallery** — image gallery with hover effects
- **Features** — feature cards (quality, time, passion)
- **Testimonials** — customer review cards with star ratings
- **Team Members** — team cards with social links
- **Services** — services grid
- **Our Skills** — animated progress bars that fill when scrolled into view
- **How It Works** — work-step cards
- **Latest Events** — event block with countdown-style units and subscribe form
- **Pricing Plans** — three pricing tiers with a highlighted popular plan
- **Top Videos** — video list with preview pane
- **Statistics** — counters that count up on scroll
- **Discount** — discount request form beside an illustration
- **Footer** — links, contact info, and gallery thumbnails

## Features

- Fully responsive design (mobile / tablet / desktop)
- Mega menu navigation
- Scroll-triggered animations: skill bars fill and stat counters count up when their section enters the viewport (`js/main.js`)
- Pure-CSS keyframe animations (up-and-down, bouncing, left/right move, flash, change-background)
- Reusable components: containers, main headings, cards, buttons, decorative dots and spikes
- Font Awesome icons and the Cairo typeface

## Tech stack

- **HTML5** — single-page semantic structure (`index.html`)
- **CSS3** — large custom stylesheet (`css/Style.css`) with variables, Flexbox/Grid, media queries, and `@keyframes`; `normalize.css` reset
- **Vanilla JavaScript** — scroll-triggered skill bars and counters (`js/main.js`)
- **Font Awesome** (bundled) and **Google Fonts (Cairo)**

## Getting started

No build step or dependencies:

```bash
git clone https://github.com/alkeenani/Alkenani-World.git
cd Alkenani-World
```

Open `index.html` in your browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Project structure

```text
Alkenani-World/
├── index.html          # All page sections
├── css/
│   ├── Style.css       # Main styles and animations
│   ├── normalize.css   # CSS reset
│   └── all.min.css     # Font Awesome
├── js/
│   └── main.js         # Scroll-triggered skill bars and counters
├── img/                # Section images and avatars (WebP)
└── webfonts/           # Font Awesome webfonts
```

## What I learned

- Scaling a stylesheet to 15+ sections without losing consistency — variables, shared headings, and card patterns
- CSS animation techniques: keyframes, hover transitions, and decorative pseudo-elements
- Triggering animations from scroll position with plain JavaScript

## Author

**Mohamed Ebrahim** — MERN Stack / Front-End Developer

- Portfolio: https://my-portfolio-alkenani.vercel.app/
- LinkedIn: https://www.linkedin.com/in/mohamed-alkenani/
- GitHub: [@alkeenani](https://github.com/alkeenani)
