// ==UserScript==
// @name         Clean Video Link
// @namespace    https://github.com/asad537/clean-video-link
// @version      1.0.0
// @description  Strip tracking junk (utm_*, si, igsh, fbclid, …) from a video page URL and copy a clean, shareable public link.
// @author       asad537
// @match        *://*.youtube.com/*
// @match        *://youtu.be/*
// @match        *://*.tiktok.com/*
// @match        *://*.instagram.com/*
// @match        *://*.facebook.com/*
// @match        *://*.fb.watch/*
// @match        *://*.pinterest.com/*
// @match        *://*.pin.it/*
// @match        *://*.vimeo.com/*
// @match        *://*.twitter.com/*
// @match        *://*.x.com/*
// @match        *://*.reddit.com/*
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// @license      MIT
// @homepageURL  https://github.com/asad537/clean-video-link
// ==/UserScript==

(function () {
  'use strict';

  // Query params that only exist for tracking / analytics and never change
  // which video is shown. Safe to remove from a public share link.
  var TRACKING_PARAMS = [
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_name',
    'si',            // YouTube / Spotify share tracking
    'feature',       // YouTube "feature=share"
    'pp',            // YouTube share params blob
    'igsh', 'igshid',// Instagram
    'fbclid',        // Facebook click id
    'mibextid',      // Facebook
    'gclid', 'dclid',// Google / DoubleClick
    'msclkid',       // Microsoft
    'twclid',        // Twitter/X
    'rdt',           // Reddit
    'share_app_id', 'share_link_id', 'share_item_id', 'tt_from',
    '_r', '_t', '_d',// TikTok share params
    'ref', 'ref_src', 'ref_url', 'source'
  ];

  // Params that ARE meaningful and must be kept, even though they look noisy.
  var KEEP_ALWAYS = ['v', 't', 'list', 'index', 'start'];

  function cleanUrl(rawUrl) {
    var url;
    try {
      url = new URL(rawUrl);
    } catch (e) {
      return rawUrl;
    }

    var params = url.searchParams;
    TRACKING_PARAMS.forEach(function (p) {
      if (KEEP_ALWAYS.indexOf(p) === -1) {
        params.delete(p);
      }
    });

    // Drop a trailing "?" if no params remain.
    url.search = params.toString() ? '?' + params.toString() : '';
    url.hash = ''; // most video share hashes are tracking too
    return url.toString();
  }

  function copy(text) {
    if (typeof GM_setClipboard === 'function') {
      GM_setClipboard(text);
      return Promise.resolve();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error('clipboard unavailable'));
  }

  function toast(msg) {
    var el = document.createElement('div');
    el.textContent = msg;
    el.style.cssText = [
      'position:fixed', 'z-index:2147483647', 'left:50%', 'bottom:24px',
      'transform:translateX(-50%)', 'background:#111', 'color:#fff',
      'font:14px/1.4 system-ui,sans-serif', 'padding:10px 16px',
      'border-radius:10px', 'box-shadow:0 4px 20px rgba(0,0,0,.3)',
      'max-width:90vw', 'word-break:break-all', 'opacity:0',
      'transition:opacity .2s'
    ].join(';');
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.style.opacity = '1'; });
    setTimeout(function () {
      el.style.opacity = '0';
      setTimeout(function () { el.remove(); }, 300);
    }, 2600);
  }

  function run() {
    var clean = cleanUrl(location.href);
    copy(clean).then(function () {
      toast('Clean link copied ✔  ' + clean);
    }).catch(function () {
      toast('Clean link: ' + clean);
    });
  }

  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('Copy clean video link', run);
  }

  // Expose for the bookmarklet / console use.
  window.__cleanVideoLink = cleanUrl;
})();
