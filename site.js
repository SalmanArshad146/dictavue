/**
 * Everything you'll want to change lives here. No build step: edit and redeploy.
 *
 * checkoutUrl: the payment page from your gateway (Paddle checkout link, Safepay/PayFast hosted page…).
 *              Leave empty until it's ready: the buy buttons then say "Coming soon" and link to supportEmail.
 */
window.VOICEFLOW_SITE = {
  price: '$29',
  priceNote: 'one-time · use on up to 3 computers',
  trialDays: 14,
  checkoutUrl: '',
  supportEmail: 'support@example.com',
  version: '0.1.0',
  downloads: {
    mac: 'https://github.com/SalmanArshad146/voiceflow/releases/latest/download/VoiceFlow-0.1.0-mac-arm64.zip',
    macIntel: 'https://github.com/SalmanArshad146/voiceflow/releases/latest/download/VoiceFlow-0.1.0-mac-x64.zip',
    windows: 'https://github.com/SalmanArshad146/voiceflow/releases/latest/download/VoiceFlow-Portable-0.1.0-x64.exe',
    linux: 'https://github.com/SalmanArshad146/voiceflow/releases/latest/download/VoiceFlow-0.1.0-x86_64.AppImage',
    linuxDeb: 'https://github.com/SalmanArshad146/voiceflow/releases/latest/download/voiceflow_0.1.0_amd64.deb',
  },
};

(function () {
  const cfg = window.VOICEFLOW_SITE;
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
      el.href = `mailto:${cfg.supportEmail}?subject=${encodeURIComponent('Buying VoiceFlow')}`;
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
    } else {
      el.href = '#download';
    }
  });
  document.documentElement.dataset.os = os || 'other';

  $$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
})();
