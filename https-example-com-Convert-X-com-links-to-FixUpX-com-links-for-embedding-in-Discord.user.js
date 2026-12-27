// ==UserScript==
// @name         Convert X.com links to FixUpX.com links for embedding in Discord.
// @namespace    https://example.com/
// @version      1.0
// @description  Replaces x.com links from "Copy link" to use FixUpX.com instead for embbedding in Discord.
// @match        https://x.com/*
// @match        https://twitter.com/*
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const originalWriteText = navigator.clipboard.writeText;

  function rewrite(url) {
    if (typeof url !== 'string') return url;

    return url
      .replace(/^https?:\/\/t\.co\//, 'https://fixupx.com/')
      .replace(
        /^https?:\/\/(www\.|m\.)?(x|twitter)\.com\//,
        'https://fixupx.com/'
      );
  }

  navigator.clipboard.writeText = function (text) {
    const rewritten = rewrite(text);

    if (rewritten !== text)
      return originalWriteText.call(this, rewritten);

    return originalWriteText.apply(this, arguments);
  };

  document.addEventListener('copy', e => {
    const selection = document.getSelection()?.toString();

    if (!selection) return;

    const rewritten = rewrite(selection);

    if (rewritten === selection) return;

    e.preventDefault();
    e.clipboardData.setData('text/plain', rewritten);
  });
})();
