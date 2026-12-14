# Dictavue website

The public sales site: features, pricing, FAQ, a thank-you page, privacy and terms. It's
plain HTML, CSS and a little JavaScript, with no build step.

## Edit
- **Price, checkout link, support email:** `site.js` (the `DICTAVUE_SITE` object at the top).
  - `checkoutUrl` is the payment page from your gateway. While it's empty, the buy buttons read
    "Coming soon: email us".
  - Set the gateway's "after payment" redirect to `https://yourdomain.com/thanks.html`.
- **Text:** `index.html`, `privacy.html` and `terms.html`.
  - Read the privacy and terms pages and adjust them to your business before going live (refund
    window, company name, country). They are a starting point, not legal advice.
- **Look:** `styles.css`, which uses the same colours and fonts as the app (light and dark).

## Preview
Open `index.html` in a browser, or run `python3 -m http.server -d website 8080` from the `voiceflow/` folder.

## Publish
Upload the folder to any static host:
- **Cloudflare Pages / Netlify:** drag and drop the `website` folder, or connect the repo with
  build command *none* and output directory `website`.
- **GitHub Pages:** publish the `website` folder.

## Downloads
The site never links to the installers, so only buyers get them. Deliver them after payment:
- set up your payment gateway to email download links after each sale, or
- send the links yourself, for example from a private Google Drive or Dropbox folder.
