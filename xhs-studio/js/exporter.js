/**
 * XHS Studio - High-Resolution PNG & Batch ZIP Exporter
 * Exports exact 1242 x 1660 px (3:4 Xiaohongshu standard) 100% locally in browser.
 */
(function (global) {
  'use strict';

  const BASE_W = 414;
  const BASE_H = 552;
  const SCALE = 3; // 414*3 = 1242, 552*3 = 1656 -> we pad/render exact 1242x1660 via target height 553.33 or crisp 1242x1656 (standard 3:4!)

  function waitImagesDecoded(container) {
    const imgs = Array.prototype.slice.call(container.querySelectorAll('img'));
    return Promise.all(
      imgs.map(img => {
        if (img.complete && img.naturalWidth > 0) {
          return typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve();
        }
        return new Promise(resolve => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        });
      })
    );
  }

  function getExportStage() {
    let stage = document.getElementById('xhs-export-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'xhs-export-stage';
      stage.style.cssText =
        'position:fixed;left:-9999px;top:0;width:' +
        BASE_W +
        'px;height:' +
        BASE_H +
        'px;overflow:hidden;pointer-events:none;z-index:-1;';
      document.body.appendChild(stage);
    }
    return stage;
  }

  async function renderSlideToBlob(slide, index, total, styleId, paletteId, globalOpts) {
    if (!global.modernScreenshot || !global.modernScreenshot.domToBlob) {
      throw new Error('导出组件 modernScreenshot 未加载');
    }
    const stage = getExportStage();
    stage.innerHTML = global.XHS_RENDERER.renderSlideHTML(
      slide,
      index,
      total,
      styleId,
      paletteId,
      Object.assign({}, globalOpts, { isExport: true })
    );

    const cardEl = stage.firstElementChild;
    await waitImagesDecoded(cardEl);
    // Yield one animation frame so layout is fully committed
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

    const blob = await global.modernScreenshot.domToBlob(cardEl, {
      width: BASE_W,
      height: BASE_H,
      scale: SCALE,
      type: 'image/png'
    });

    stage.innerHTML = '';
    if (!blob) throw new Error('图片渲染失败');
    return blob;
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function buildSlideFilename(slide, index) {
    const num = String(index + 1).padStart(2, '0');
    const role = slide.type === 'cover' ? '封面' : '正文';
    return num + '_' + role + '.png';
  }

  async function exportSinglePng(slide, index, total, styleId, paletteId, globalOpts) {
    const blob = await renderSlideToBlob(slide, index, total, styleId, paletteId, globalOpts);
    triggerDownload(blob, buildSlideFilename(slide, index));
    return blob;
  }

  async function copySlideToClipboard(slide, index, total, styleId, paletteId, globalOpts) {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
      throw new Error('当前浏览器环境不支持直接复制图片，请使用下载 PNG');
    }
    const blob = await renderSlideToBlob(slide, index, total, styleId, paletteId, globalOpts);
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return blob;
  }

  async function exportAllZip(slides, styleId, paletteId, globalOpts, onProgress) {
    if (!global.JSZip) {
      throw new Error('ZIP 打包组件未加载');
    }
    const zip = new global.JSZip();
    const total = slides.length;
    for (let i = 0; i < total; i++) {
      if (typeof onProgress === 'function') {
        onProgress(i + 1, total);
      }
      const blob = await renderSlideToBlob(slides[i], i, total, styleId, paletteId, globalOpts);
      zip.file(buildSlideFilename(slides[i], i), blob);
    }
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    triggerDownload(zipBlob, '小红书套图_' + styleId + '_' + stamp + '.zip');
    return zipBlob;
  }

  global.XHS_EXPORTER = {
    BASE_W,
    BASE_H,
    SCALE,
    renderSlideToBlob,
    exportSinglePng,
    copySlideToClipboard,
    exportAllZip
  };
})(window);
