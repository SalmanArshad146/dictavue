/**
 * Everything you'll want to change lives here. No build step: edit and redeploy.
 *
 * checkoutUrl: the payment page from your gateway (Paddle checkout link, Safepay/PayFast hosted page…).
 *              Leave empty until it's ready: the buy buttons then say "Coming soon" and link to supportEmail.
 *              After payment, the gateway (or you) emails the buyer the download links. They are never on this site.
 */
window.DICTAVUE_SITE = {
  price: '$29',
  priceNote: 'one-time payment · yours forever',
  checkoutUrl: '',
  supportEmail: 'support@example.com',
  version: '0.1.0',
};

(function () {
  const cfg = window.DICTAVUE_SITE;
  const $$ = (sel) => document.querySelectorAll(sel);

  // Text placeholders: <span data-site="price"></span>
  $$('[data-site]').forEach((el) => {
    const v = cfg[el.dataset.site];
    if (v !== undefined) el.textContent = String(v);
  });
  $$('[data-site-mail]').forEach((el) => {
    el.href = `mailto:${cfg.supportEmail}`;
    if (!el.textContent.trim()) el.textContent = cfg.supportEmail;
  });

  // Buy buttons
  $$('[data-buy]').forEach((el) => {
    if (cfg.checkoutUrl) {
      el.href = cfg.checkoutUrl;
    } else {
      el.href = `mailto:${cfg.supportEmail}?subject=${encodeURIComponent('Buying Dictavue')}`;
      el.textContent = 'Coming soon: email us';
    }
  });


  $$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
})();
