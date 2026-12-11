# Vesper template

Static HTML + Tailwind CSS v4 + Preline + Swiper. No framework, no runtime build on the server.

    npm install
    npm run dev       # watch while editing
    npm run build     # minified assets/css/output.css

Deploying: upload the folder (or push to Git) to Netlify, Vercel, Cloudflare Pages or any static host.
- `assets/css/output.css` is already built and included. Rebuild after changing any HTML or `input.css`.
- Preline and Swiper are shipped locally (`assets/js/preline.js`, `assets/js/swiper-bundle.min.js`, `assets/css/swiper-bundle.min.css`), so deploys never need `node_modules`.
- After upgrading either package run `npm run vendor` to refresh those copies.
- `404.html` uses absolute paths (`/assets/...`) so it works from any URL depth.
- Replace the placeholder Instagram URL and the WT GENIOUS link (`href="#"` in each footer).
