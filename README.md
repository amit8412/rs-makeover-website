# RS Makeover website

React + TypeScript + Vite + Tailwind + React Router + Framer Motion + GSAP + Lucide.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # type-check + production build into dist/
    npm run preview

Brand rules: `public/brand/logo.png` is the original logo. Never edit it. Optimised portfolio photos and videos go in
`public/gallery` and `public/videos` and are listed in `src/data/portfolio.ts`.
Edit contact details only in `src/config/site.ts`. Netlify: build command `npm run build`, publish directory `dist`.

## Site features

- Responsive brand pages: Home, About, Services, Portfolio, category galleries, Reels, Booking and Contact.
- Original supplied logo is preserved; portfolio media is kept in `public/gallery` and `public/videos`.
- Motion uses Framer Motion with reduced-motion support; GSAP + ScrollTrigger are available for focused scroll scenes.
- The homepage includes a bridal edit, service highlights, booking steps and contact details.
- Service enquiries are handled directly with Rohit.
- SEO metadata and LocalBusiness structured data are generated at build time. Set `VITE_SITE_URL` to the approved public HTTPS origin before a production build; this emits absolute canonical/Open Graph URLs, `sitemap.xml`, and the sitemap directive in `robots.txt`. If unset, those absolute URLs and the sitemap are omitted and the build warns. Localhost, IP, and placeholder URLs are rejected for builds.

## Deploy checklist

1. Push this folder to a Git repository and import it into Netlify.
2. After approving the domain, set `VITE_SITE_URL` in Netlify to its HTTPS origin (no path, query, or fragment), then rebuild. This generates `sitemap.xml` using that domain and adds its sitemap URL to `robots.txt`.
3. For WhatsApp-only bookings, leave `VITE_BOOKING_BACKEND` unset/false.
4. Only after deploying and testing booking submission and status lookup, set `VITE_BOOKING_BACKEND=true` and `ADMIN_TOKEN` (at least 16 random characters) in Netlify environment variables, then redeploy.
5. Optional owner email alerts need `RESEND_API_KEY`, `NOTIFY_EMAIL` and a verified `FROM_EMAIL`.
6. Test every route, mobile menu, WhatsApp link, form validation, gallery lightbox, video playback and admin workflow before announcing the site.

## Booking system

**Works now, no setup:** the form validates, then opens WhatsApp (+91 88308 69747) with the request pre-filled.
The request reaches Rohit only when the visitor taps Send in WhatsApp. Nothing is stored by the website.

**Optional backend (Netlify Functions + Netlify Blobs)** adds saved requests, Pending/Confirmed/Declined/Cancelled
statuses, double-booking protection, email alerts and an owner dashboard at `/admin/bookings`.

1. Deploy to Netlify from Git (Node 22 is set in `netlify.toml`).
2. Site settings > Environment variables: `VITE_BOOKING_BACKEND=true`, `ADMIN_TOKEN` (16+ random characters).
   Optional email alerts: `RESEND_API_KEY`, `NOTIFY_EMAIL`, `FROM_EMAIL`. See `.env.example`.
3. Redeploy. Open `/admin/bookings`, sign in with `ADMIN_TOKEN`, and confirm or decline requests.

A booking shows Confirmed only after Rohit presses Confirm. Confirming locks the date and time atomically, so two
requests can never both be confirmed for one slot. Without the backend environment variable, booking falls back to WhatsApp and the site does not store requests.
