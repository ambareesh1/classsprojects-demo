# CLASSS Projects — team demo and WordPress foundation

Prepared by Projiverse from the full 19-page CLASSS development brief.

## What is delivered

1. A responsive frontend with an illustrative project catalogue. Its transaction and enquiry links open WordPress and WooCommerce when a backend URL is configured.
2. `classs-theme.zip`: installable custom WordPress theme, matching the preview's engineering design direction.
3. `classs-core.zip`: installable custom-content foundation for project CMS, taxonomy, REST-visible project fields, enquiry pipeline, customer requests, sample-content setup and WooCommerce image fallback.

The WordPress theme is named **CLASSS Engineering**: white, deep navy and electric blue; Space Grotesk headings and DM Sans body text. No paid page builder or theme licence is required for these files. WordPress and WooCommerce retain their own licences.

## Staging walkthrough

1. Set the WordPress URL in `demo/wordpress-config.js` as described in the repository README.
2. Projects: search for Arduino or ESP32, try the filters, then open a project and request a quote.
3. Shop: use the WooCommerce catalogue to add a product, review the cart and complete a staging order with a test payment method.
4. Account: use a WordPress staging account to view orders and your own project requests.
5. 3D Printing and Bulk Orders: open their WordPress forms and submit sample requirements. The printing estimate uses the weight entered in the frontend. The staging forms do not upload files.
6. In WordPress admin, verify the enquiry, set its status and record a quote. In WooCommerce, verify the order and its line items.

## Install the WordPress foundation on staging

Prerequisites: a supported WordPress/WooCommerce installation, PHP 8.1+, MySQL/MariaDB, HTTPS, backups and a staging site. Owning a domain alone is not a hosting installation.

1. In WordPress, install WooCommerce using its official plugin and complete its setup.
2. Appearance → Themes → Add New → Upload Theme → `classs-theme.zip` → activate.
3. Plugins → Add New → Upload Plugin → `classs-core.zip` → activate.
4. Settings → CLASSS Setup → Import staging sample content.
5. Settings → Permalinks → save. Confirm projects archive `/projects/` and individual `/project/.../` URLs.
6. WooCommerce → Settings: set store country/currency, account pages, cart/checkout pages, storefront visibility and sandbox payment rules. Sample INR prices are illustrative.
7. Appearance → Customize → CLASSS homepage: edit headline, description and hero image.
8. Projects: edit content, featured image or image URL, branch, technology, difficulty, indicative budget, explanation, applications, product IDs, video, public document URL and SEO metadata. Projects remain editable through WordPress; no code changes are needed for these fields.
9. Products: use native WooCommerce to manage price, stock, SKU, categories, variations and product photographs. Replace remote illustrative images with approved owned Media Library assets.
10. CLASSS Enquiries: review submissions, set status, record quotations and team notes. Logged-in customers can see their own submissions in My Account → Project requests.
11. Create separate staging customer and staff accounts through WordPress with fresh passwords. Use separate accounts for customer and admin verification.
12. Configure the real WhatsApp number in Settings → CLASSS Setup only when ready. Clicking its enabled link opens WhatsApp; form submissions do not automatically send messages.

## What still requires production implementation

- Deploy and test the theme and plugin on the target WordPress host.
- Configure server-side authentication and appropriate staff roles; the foundation uses native WordPress/WooCommerce accounts, with enquiries restricted to administrators.
- Configure and sandbox-test Razorpay or the selected payment gateway, shipping provider and WooCommerce tax/shipping settings.
- Connect SMTP/transactional email and WhatsApp/SMS providers. The foundation records requests but does not automatically email quotations.
- Implement private STL/OBJ/STEP/BOM uploads with authenticated storage, file validation, size limits and access controls. Uploads are intentionally disabled in the foundation, rather than stored publicly in the Media Library.
- Add private customer quote acceptance, PO attachment, quote-to-order conversion, enquiry notifications and institution pricing as scoped extensions.
- Add automatic 3D geometry/slicing quotation and real AI-assisted search only when specified; neither is provided by the demo estimate/keyword search.
- Configure advanced catalogue filters, product variations, real galleries/video/PDF assets, related components and real testimonials for the actual catalogue.
- Add analytics, consent handling as needed, CRM and conversion events.
- Approve privacy, refunds, delivery, warranty and academic-project service terms before real checkout.
- Run staging end-to-end QA and a security/accessibility/performance review before launch.

## Verification completed

The connected storefront was exercised against a local WordPress and WooCommerce installation. A quote request was saved as a private enquiry, and a WooCommerce cart and staging order were verified in the database. Run the same checks on the deployed staging site with the intended storefront URL and payment settings.

## Images

All photos are illustrative. `image-credits.json` records source, photographer and licence, also shown on the preview's Demo Information page and the WordPress Image Credits page. Images are displayed from verified Wikimedia original URLs because local asset download was blocked in this environment. They may depend on external availability and should be moved to approved local assets for production. CC BY-SA images retain their applicable licence; cropped/resized display is disclosed.

## Ownership and maintenance

Custom theme and custom plugin source are included. Content lives in WordPress and commerce data in WooCommerce. Plugin/provider renewals, hosting and paid integrations must be itemised in the client agreement. Free first-year maintenance should have defined support hours and distinguish fixes/updates from new features.
