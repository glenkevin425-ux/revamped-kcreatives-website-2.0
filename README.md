# Kcreatives® — Digital Studio

Official website for **Kcreatives**, an independent, founder-led creative studio in Kenya.

**Design. Strategy. Growth.**  
*Your Business. Seen. Remembered. Chosen.*

## Experience architecture

The website is organised around a straightforward client journey:

| Page | Role |
| --- | --- |
| `index.html` | Studio positioning, featured concept work and service overview |
| `services.html` | Service scope and enquiry entry points |
| `work.html` | Selected concept studies and creative rationale |
| `pricing.html` | Interactive indicative project estimator |
| `studio.html` | Studio philosophy and working principles |
| `contact.html` | Project brief and WhatsApp hand-off |

## Technology

- Semantic HTML5 for page structure and accessible form controls.
- CSS for responsive layouts, typography, colour system and light/dark themes.
- Vanilla JavaScript for navigation, theme persistence, enquiry handling and price estimation.
- No framework, package manager, build pipeline or server-side runtime is required.

## Project structure

```text
.
├── index.html
├── services.html
├── work.html
├── pricing.html
├── studio.html
├── contact.html
├── styles.css
├── script.js
└── README.md
```

All pages share the same stylesheet and JavaScript. Keep shared assets at the repository root unless every reference is updated.

## Key functionality

### Navigation and themes
- Full-screen navigation overlay with keyboard dismissal.
- Persistent light/dark preference stored in local storage.
- Responsive layouts for mobile, tablet and desktop.
- Reduced-motion preference support.

### Project estimator
The pricing page lets visitors select multiple service categories and calculates an indicative combined range in Kenyan shillings. It prepares a WhatsApp message containing the selections and estimate. It does not issue a binding quote.

### Project enquiry
The contact form validates required fields and prepares the brief in WhatsApp. Visitors review and send the message themselves. The website does not automatically transmit or store enquiry submissions.

## Service and portfolio accuracy

The site presents graphic design, brand identity and Meta/TikTok paid social creative. Confirm project scope, deliverables, timelines and final fees in writing before work begins.

The Good Form and Own the Room portfolio entries are self-initiated concept studies, not commissioned client work. Do not represent them as client projects or add unverified testimonials, performance figures or client outcomes.

## Local preview

This is a static website. Open `index.html` in a browser or serve the repository root with any local static web server. No dependency installation or build command is required.

## Deployment

The site is compatible with Vercel and other static hosting providers.

For Vercel:
1. Import this repository.
2. Select **Other** as the framework preset if prompted.
3. Leave the build and install commands empty.
4. Use the repository root (`.`) as the output directory when an explicit output directory is required.
5. Deploy.

The production entry point is `index.html`. No environment variables or server-side functions are required by this implementation.

## Release checklist

- Verify all internal links and page titles.
- Test navigation, theme persistence and form validation on mobile and desktop.
- Confirm WhatsApp hand-off opens with the expected brief or estimate.
- Review service descriptions, indicative pricing and contact information before release.
- Preserve clear labelling of concept work until verified client projects are approved for publication.

---

**Kcreatives®** · Independent creative studio · Kenya
