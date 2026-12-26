// ==UserScript==
// @name         YouTube Dark Filter v2
// @namespace    https://github.com/rakou1986/youtube-dark-filter
// @author       rakou1986
// @version      2026-12-26
// @description  ダークモードでもまぶしいYoutubeを全体的に暗くする
// @license      MIT
// @match        https://www.youtube.com/*
// @grant        none
// ==/UserScript==

(function() {
  'use strict';

  const VIDEO_BRIGHTNESS = 0.6; // 動画の明るさ（0.0〜1.0）
  const THUMBNAIL_BRIGHTNESS = 0.6; // サムネイルの明るさ（0.0〜1.0）

  const style = document.createElement('style');
  style.textContent = `
    video.html5-main-video {
      filter: brightness(${VIDEO_BRIGHTNESS}) !important;
    }

    ytd-thumbnail img,
    yt-thumbnail-view-model img,
    ytm-shorts-lockup-view-model img,
    .ytp-cued-thumbnail-overlay-image,
    .ytp-videowall-still-image {
      filter: brightness(${THUMBNAIL_BRIGHTNESS}) !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
})();