// ==UserScript==
// @name         reddit /media → actual post
// @match        https://*.reddit.com/media*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(async () => {
  const raw = new URLSearchParams(location.search).get('url');
  if (!raw) return;
  try {
    const r = await fetch(
      `https://www.reddit.com/api/info.json?url=${encodeURIComponent(raw)}`,
      { credentials: 'include' }
    );
    const post = (await r.json())?.data?.children?.[0]?.data;
    if (post?.permalink) return location.replace('https://old.reddit.com' + post.permalink);
  } catch (e) { /* fall through */ }
  location.replace(raw);   // no submission found — at least show the image
})();