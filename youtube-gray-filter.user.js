// ==UserScript==
// @name         YouTube Gray Filter
// @namespace    https://github.com/rakou1986/youtube-gray-filter
// @author       rakou1986
// @version      2026-12-25
// @description  Youtubeのダークモードを台無しにする白くてまぶしい動画を暗くする
// @license      MIT
// @match        https://www.youtube.com/*
// @grant        none
// ==/UserScript==

(function() {
  'use strict';

  // 入力 0.0〜1.0（0.1刻み）に対する出力の明るさ（sRGB）
  // 0.5（中間調）までは1:1でそのまま通し、0.6以上のまぶしい領域だけ圧縮
  const CURVE = '0 0.08 0.17 0.25 0.34 0.42 0.50 0.55 0.57 0.57 0.57';
  const FILTER_ID = 'yt-highlight-rolloff';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none;';

  const filter = document.createElementNS(svgNS, 'filter');
  filter.setAttribute('id', FILTER_ID);
  filter.setAttribute('color-interpolation-filters', 'sRGB');

  const transfer = document.createElementNS(svgNS, 'feComponentTransfer');
  for (const ch of ['feFuncR', 'feFuncG', 'feFuncB']) {
    const func = document.createElementNS(svgNS, ch);
    func.setAttribute('type', 'table');
    func.setAttribute('tableValues', CURVE);
    transfer.appendChild(func);
  }

  filter.appendChild(transfer);
  svg.appendChild(filter);
  document.documentElement.appendChild(svg);

  const style = document.createElement('style');
  style.textContent = `
    video.html5-main-video {
      filter: url(#${FILTER_ID}) !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
})();
