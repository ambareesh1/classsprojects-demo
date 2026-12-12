# CLASSS Projects

Client website prototype and WordPress/WooCommerce foundation by Projiverse.

## Repository structure

- `demo/`: latest charcoal/red interactive prototype, responsive PWA shell and WhatsApp enquiry panel.
- `wordpress/classs-theme/`: custom WordPress theme foundation.
- `wordpress/classs-core/`: project CMS and enquiry plugin foundation.
- `docs/WORDPRESS_SETUP.md`: setup instructions and production boundaries.

## Run the demo

From this repository, run:

```sh
python3 -m http.server 8000 --directory demo
```

Open http://localhost:8000. No build step or npm dependency installation is required. Service workers require HTTPS or localhost.

### Connect the storefront to WordPress

1. Install WordPress, WooCommerce and the CLASSS Core plugin from this branch. Configure and publish the WooCommerce Shop, Cart, Checkout and My Account pages. Check that storefront visibility permits your staging visitors.
2. Set `CLASSS_WORDPRESS_URL` in `demo/wordpress-config.js` to the public WordPress site URL, for example `https://store.example.com`. For local testing, HTTP localhost is supported. The configuration contains only a public URL.
3. Serve or redeploy `demo/`. The frontend discovers the WordPress page URLs through the public `/classs/v1/storefront` REST endpoint. The WordPress host must allow the storefront's origin to read that endpoint.

Projects, Services, 3D Printing and Bulk Orders remain browsable in the frontend. Their enquiry buttons open a WordPress form that saves a private enquiry. Shop, Shopping Bag, Checkout, and My Account open the native WooCommerce pages. WooCommerce manages cart sessions, orders, pricing, stock and customer accounts. Staff review enquiries and store data in WordPress admin.

The starter catalogue is illustrative. With the WordPress URL unset, catalogue browsing remains available and store and enquiry links show a connection notice. Previous browser-only demo records are not imported. Model uploads and payment gateways require separate configuration.

## WhatsApp

Set `CONTACT_CONFIG.whatsappNumber` in `demo/app.js` to the verified business number including country code. Currently blank: the panel prepares a message but does not open a business conversation. No API credentials are required for click-to-chat; automated business messaging is not implemented.

## WordPress

The WordPress foundation is a separate implementation from the live prototype. Its styling is an earlier design foundation; port the approved final UI before production deployment. Install WooCommerce and the custom theme/plugin on staging. Follow `docs/WORDPRESS_SETUP.md`. PHP/WordPress runtime validation still needs to be completed.

## Images

Image sources, credits and licences are recorded in `demo/assets/image-credits.json` and `wordpress/classs-core/image-credits.json`. Images are illustrative and remotely hosted. Replace them with approved product/project photos for production. Preserve licence requirements and author attribution.

## Deployment

Any static host can serve `demo/`. Hosting infrastructure identifiers and credentials are excluded from this export. Do not commit `.env` files, real credentials, private uploads or customer data. The current live demo remains at https://classs-projects-team-demo.projiverse-4553.chatgpt.site.

## Deploy the demo on Vercel

Import this GitHub repository into Vercel. Keep Root Directory at the repository root, Framework Preset as Other, Output Directory as demo and Build Command empty. The included vercel.json sets these defaults. The connected storefront needs the public WordPress URL in `demo/wordpress-config.js`. Vercel deployment has not been performed by this export. WordPress PHP files are excluded from the deployed output by outputDirectory.
