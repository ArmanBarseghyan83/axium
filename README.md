# AXIUM General Contracting

## Running locally
From this project folder, run `npm ci` (if dependencies are not installed), then `npm start`. Use `npm run build` for production and `npm test -- --watchAll=false` for the assistant test.

## Editing
- Theme: `src/index.css` — primary gold, navy background, light text, white surface, and neutral colors.
- Animation settings: `src/App.js`; individual elements use AOS data attributes. Reduced-motion preferences are respected.
- FAQ assistant: `src/components/ChatAssistant.js`; edit the questions, matching patterns and responses there. It is local and automated; no API, subscription or submission of chat messages.
- Testimonials are sample copy until genuine client reviews are available.
- Original imagery, contact form settings, and map embed are retained.

No deployment was performed. Before publishing, check the contact form, map, mobile layout, and replace sample testimonials with approved genuine reviews.
