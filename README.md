# Edgevix Technology

A React and TypeScript site built with Vite. The homepage uses a Three.js glass model with a static fallback. The renderer loads on demand and respects the visitor’s reduced-motion preference.

## Development

Run `npm ci` with a current Node.js LTS release, then `npm run dev`. Use `npm run typecheck` and `npm run build` before previewing with `npm run preview`.

The contact page works with a direct email link when no EmailJS configuration is available. To enable the form, provide `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` in an ignored local environment file or in the build environment. All Vite client values are public. Keep private credentials out of the frontend.

## Pages

The company pages use hash routes, including `/#/products`, `/#/services`, `/#/solutions`, `/#/about`, `/#/how-we-work` and `/#/contact`. The support and privacy pages at `/support/` and `/privacy/` are independent HTML documents. Keep their public URLs stable.

Product descriptions live in `pages/Products.tsx`. The current experiment has no outbound link. Add a public URL when the product is ready.

## Publishing

Build outside the active web root. Back up the existing static files, keep separately managed subdirectories and prior hashed assets, then publish the new assets before switching HTML entry points. Keep existing API routes unchanged. Shared static images and styles have long cache lifetimes, so use new filenames for future revisions. Check both domains and test desktop, mobile, keyboard navigation and reduced motion.

The site uses the Nginx snippet in `deploy/nginx/edgevix-static-compression.conf` inside its static file locations. It compresses JavaScript and CSS for browsers that accept gzip. To check a release, request a built JavaScript asset with `Accept-Encoding: gzip` and verify the response advertises `Content-Encoding: gzip` and `Vary: Accept-Encoding`.
