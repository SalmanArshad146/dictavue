/**
 * Everything you'll want to change lives here. No build step: edit and redeploy.
 *
 * checkoutUrl: the payment page from your gateway (Paddle checkout link, Safepay/PayFast hosted page…).
 *              Leave empty until it's ready: the buy buttons then say "Coming soon" and link to supportEmail.
 * downloads:   installers attached to the GitHub release (github.com/SalmanArshad146/dictavue/releases).
 */
window.DICTAVUE_SITE = {
  price: '$29',
  priceNote: 'one-time payment · yours forever',
  checkoutUrl: '',
  supportEmail: 'support@example.com',
  version: '0.1.0',
  downloads: {
    mac: 'https://github.com/SalmanArshad146/dictavue/releases/download/v0.1.0/Dictavue-0.1.0-mac-arm64.zip',
    macIntel: 'https://github.com/SalmanArshad146/dictavue/releases/download/v0.1.0/Dictavue-0.1.0-mac-x64.zip',
    windows: 'https://github.com/SalmanArshad146/dictavue/releases/download/v0.1.0/Dictavue-Portable-0.1.0-x64.exe',
    windowsZip: 'https://github.com/SalmanArshad146/dictavue/releases/download/v0.1.0/Dictavue-0.1.0-win.zip',
    linux: 'https://github.com/SalmanArshad146/dictavue/releases/download/v0.1.0/Dictavue-0.1.0-x86_64.AppImage',
    linuxDeb: 'https://github.com/SalmanArshad146/dictavue/releases/download/v0.1.0/dictavue_0.1.0_amd64.deb',
  },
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


  // Download links
  $$('[data-download]').forEach((el) => {
    const url = cfg.downloads[el.dataset.download];
    if (url) el.href = url;
  });

  // Main download button: best guess for the visitor's computer
  const ua = navigator.userAgent;
  const os = /Windows/i.test(ua) ? 'windows' : /Mac OS X|Macintosh/i.test(ua) ? 'mac' : /Linux|X11/i.test(ua) && !/Android/i.test(ua) ? 'linux' : null;
  const labels = { windows: 'Download for Windows', mac: 'Download for Mac', linux: 'Download for Linux' };
  $$('[data-download-auto]').forEach((el) => {
    if (os) {
      el.href = cfg.downloads[os];
      el.textContent = labels[os];
    }
  });

  $$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
})();
