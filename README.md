# SM Graphics

A responsive React website for **SM Graphics**, a printing and customisation studio in Kumta, Karnataka. The site presents printing services, personalised gifts, team apparel and completed work, with direct WhatsApp enquiry links for each requirement.

**Website:** [SM-Graphics on GitHub Pages](https://ishrat8424.github.io/SM-Graphics/)

## Features

- Large-format printing, signage, packaging and stationery services
- Personalised mugs, frames, cushions, keychains and photo prints
- Custom kabaddi, cricket, volleyball, football and polo apparel
- Searchable and filterable product and service catalogues
- Image previews and product-specific customisation forms
- WhatsApp enquiry messages generated from selected requirements
- Customer work gallery with keyboard-accessible image navigation
- Responsive desktop and mobile layouts
- Reduced-motion support and accessible navigation controls

## Tech Stack

- React
- Vite
- React Router
- Framer Motion
- Lucide React
- CSS

## Getting Started

### Requirements

- Node.js
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL displayed by Vite.

### Production Build

```bash
npm run build
```

Preview the production build with:

```bash
npm run preview
```

## Project Structure

```text
public/             Images and public website assets
src/
  components/       Reusable React components
  App.jsx           Main application and page sections
  data.js           Services, products, gallery and customisation data
  main.jsx          Application entry point
  styles.css        Global styles
dist/               Generated production build
```

## Customisation

Update the catalogue and WhatsApp details in [src/data.js](/src/data.js).

- Add or edit services and products in the `services`, `products` and `gallery` exports.
- Update product enquiry fields in `customisationFields`.
- Change the studio WhatsApp number in `waNumber`.
- Replace or add images in [public/](/public/) and update their paths in `src/data.js`.

## Contact

- **Studio:** SM Graphics
- **Location:** Masur Cross, Kumta, Karnataka
- **Phone / WhatsApp:** [+91 94829 13919](tel:+919482913919)
- **Instagram:** [@smcustomhub](https://www.instagram.com/smcustomhub/)

## License

This project is for SM Graphics. All brand names, photographs and artwork should be used with the appropriate ownership or publication permission.
