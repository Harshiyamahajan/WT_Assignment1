# Resume & Bio-data Multi-Page Website

A responsive, multi-page academic portfolio, **Resume**, and **Bio-data** website built for **Harshiya Mahajan** using semantic HTML5, CSS3, jQuery, and JavaScript.

## Features

- **Multi-Page Architecture**
  - **`index.html` (Home):** Hero introduction, quick profile summary with portrait photo, navigation cards, and technical/project highlights.
  - **`resume.html` (Resume):** Full curriculum vitae including contact strip, professional summary, technical skills, education, key projects (*FlatHunter AI*, *Lead Management System*, *Personal Portfolio Website*), and activities/interests.
  - **`biodata.html` (Bio-data):** Formal bio-data formatted with semantic HTML `<table>` layouts, passport-style portrait photo, educational qualifications table, and declaration block.
  - **`contact.html` (Contact):** Direct contact details table and an interactive inquiry form.
- **jQuery & JavaScript Interactivity (`js/script.js`)**
  - **Light / Dark Theme Toggle** persisted in `localStorage`.
  - **Responsive Mobile Menu** and smooth scroll-to-top button.
  - **Resume Project Filter & Accordion:** Filter projects by technology (`All Projects`, `Python`, `HTML / CSS / JS`, `Docker / AI`, `SQL / DBMS`) and expand/collapse project details.
  - **Editable Bio-data Fields:** Inline editing mode (`Edit Personal Fields`) for customizable personal particulars saved in `localStorage`, plus a `Reset Placeholders` control.
  - **Contact Form Validation:** Real-time blur validation and submit checks for name, email, subject, and message.
  - **One-Click Copy & Print:** Copy phone/email chips with toast notifications and clean `@media print` stylesheets for printing or saving Resume/Bio-data as PDF.
  - **Offline Resilience:** Loads jQuery 3.7.1 via CDN and includes a lightweight vanilla JS fallback adapter if opened offline.

## Project Structure

```text
Assignment1/
├── index.html          # Home & profile overview
├── resume.html         # Curriculum Vitae / Resume
├── biodata.html        # Formal Bio-data with editable fields
├── contact.html        # Contact details & validated form
├── css/
│   └── styles.css      # Responsive styling, themes, and print rules
├── js/
│   └── script.js       # jQuery & JavaScript interactivity
├── images/
│   └── profile.jpg     # Portrait photo
└── README.md           # Project documentation
```

## Getting Started

1. Clone or download this repository:
   ```bash
   git clone https://github.com/Harshiyamahajan/WT_Assignment1.git
   ```
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox), or serve the folder with a local static server (e.g., VS Code **Live Server** or `python -m http.server`).

## Technologies Used

- **HTML5** (semantic landmarks, tables, forms, accessible attributes)
- **CSS3** (CSS custom properties, Flexbox, Grid, responsive media queries, print styles)
- **jQuery 3.7.1 & JavaScript** (DOM manipulation, animations, event handling, `localStorage`)
