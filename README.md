# Kcreatives® — Digital Studio

The official website for **Kcreatives**, an independent creative studio in Kenya. The site presents the studio’s services, creative direction and selected work, and provides a direct route for prospective clients to start a project.

> **Design. Strategy. Growth.**  
> Your Business. Seen. Remembered. Chosen.

## Overview

Kcreatives works with businesses that want a more considered visual identity and clearer communication. The website is designed to reflect that positioning through an editorial layout, confident typography, restrained colour, and focused project enquiries.

The experience is responsive across mobile, tablet and desktop, with a persistent light/dark theme preference and a compact full-screen navigation system.

## Website

| Page | Purpose |
| --- | --- |
| `index.html` | Studio introduction, positioning, featured concepts and service overview |
| `services.html` | Service descriptions, indicative packages and pricing |
| `work.html` | Selected creative concepts and project thinking |
| `studio.html` | Studio philosophy, approach and positioning |
| `contact.html` | Project enquiry form and direct contact information |

## Services represented

- **Graphic design** — posters, flyers and promotional campaign assets.
- **Brand identity** — logo design and visual identity direction.
- **Paid social creative** — creative for Meta platforms and TikTok.

Service descriptions and indicative prices are presented on the Services page. Final scope and quotations are confirmed against each project brief.

## Technology

The website uses a lightweight front-end stack:

- **HTML5** for semantic page structure.
- **CSS3** for layout, responsive behaviour, visual styling and theme variants.
- **Vanilla JavaScript** for navigation, theme persistence, interaction and enquiry handling.

There is no application framework, package manager or compilation pipeline. The site is delivered as static files and can be hosted by any static-site provider.

## Project structure

```text
.
├── index.html
├── services.html
├── work.html
├── studio.html
├── contact.html
├── styles.css
├── script.js
└── README.md
```

All pages share the same stylesheet and JavaScript file. Keep these assets at the repository root unless the references in every page are updated accordingly.

## Experience and functionality

- Responsive layouts for common mobile, tablet and desktop viewports.
- Full-screen navigation with keyboard dismissal and current-page indication.
- Light and dark themes, with the selected preference stored locally in the browser.
- Scroll-based reveal effects and a subtle reading-progress indicator.
- Reduced-motion handling based on the visitor’s system preference.
- Service links that can preselect an enquiry category.
- A project brief form that validates required fields and prepares an enquiry in WhatsApp for the visitor to review and send.

### Enquiry flow

The contact form does not submit to a website database or send a message automatically. After validation, it prepares the project details and opens WhatsApp. The visitor reviews the message and chooses whether to send it.

## Local preview

Because the project is static, no dependency installation or build command is required.

1. Clone or download the repository.
2. Open `index.html` in a browser, or serve the repository root using a local static web server.
3. Navigate through the site and test the contact flow on a device with WhatsApp available.

## Deployment

The repository can be deployed to Vercel or another static hosting platform.

For a standard Vercel deployment:

1. Import this repository into the hosting project.
2. Select **Other** as the framework preset if a framework selection is required.
3. Leave the build command and install command unset.
4. Set the output directory to the repository root (`.`) if the platform requires an explicit value.
5. Deploy the project.

The production entry point is `index.html`. No server-side runtime or environment variables are required by the current implementation.

## Content and brand governance

The portfolio currently includes two self-initiated concept explorations:

- **Good Form** — brand identity direction.
- **Own the Room** — social campaign direction.

These are concept studies, not commissioned client projects. Keep that distinction clear until verified client work is added. Do not publish unverified client names, testimonials, performance figures or project outcomes.

Before publishing future updates, review service descriptions, pricing, contact channels and portfolio permissions for accuracy.

## Maintenance

When updating the website:

1. Preserve shared navigation, footer and theme behaviour across all pages.
2. Keep page metadata, titles and descriptions specific to each page.
3. Test responsive layouts and navigation at mobile and desktop widths.
4. Verify all internal links, service preselection links and contact actions.
5. Check keyboard interaction and reduced-motion behaviour.
6. Confirm that public-facing service details and contact information are current.

---

**Kcreatives®**  
Independent creative studio · Kenya  
**Design. Strategy. Growth.**
