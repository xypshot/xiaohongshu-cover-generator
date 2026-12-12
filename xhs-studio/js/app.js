/**
 * XHS Studio - Interactive Application Controller
 * Handles state, live copy parsing, unconstrained image upload/paste/drag,
 * direct canvas focal-point dragging, IndexedDB persistence, and PNG/ZIP export.
 */
(function (global) {
  'use strict';

  const CONFIG = global.XHS_CONFIG;
  const PARSER = global.XHS_PARSER;
  const STORAGE = global.XHS_STORAGE;
  const RENDERER = global.XHS_RENDERER;
  const EXPORTER = global.XHS_EXPORTER;

  const state = {
    rawCopy: '',
    activeCategory: 'all',
    layoutMode: 'standard', // 'standard' (3-column) | 'writer' (50/50 split)
    drawerOpen: false,
    styleId: 'memo',
    paletteId: 'warm',
    showPageNum: true,
    activeSlideIndex: 0,
    slides: []
  };

  let saveTimer = null;
  let parseTimer = null;
  let toastTimer = null;

  // DOM helpers
  const $ = id => document.getElementById(id);

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function showExportModal(text) {
    $('exportModalText').textContent = text || '正在生成高清 PNG...';
    $('exportModal').classList.add('show');
  }

  function hideExportModal() {
    $('exportModal').classList.remove('show');
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      STORAGE.saveState(state);
    }, 350);
  }

  function getActiveSlide() {
    if (!state.slides.length) return null;
    if (state.activeSlideIndex >= state.slides.length) {
      state.activeSlideIndex = state.slides.length - 1;
    }
    if (state.activeSlideIndex < 0) state.activeSlideIndex = 0;
    return state.slides[state.activeSlideIndex];
  }

  // ==================== Rendering UI ====================

  function renderCategoryBar() {
    const bar = $('categoryBar');
    if (!bar || !CONFIG.CATEGORIES) return;
    bar.innerHTML = CONFIG.CATEGORIES.map(cat => {
      const count =
        cat.id === 'all'
          ? CONFIG.STYLES.length
          : CONFIG.STYLES.filter(s => (s.categories || []).indexOf(cat.id) !== -1).length;
      const active = cat.id === state.activeCategory ? ' active' : '';
      return (
        '<button class="cat-tab' +
        active +
        '" data-cat-id="' +
        cat.id +
        '">' +
        cat.label +
        ' <span style="opacity:0.6;font-size:10.5px">' +
        count +
        '</span></button>'
      );
    }).join('');
  }

  function renderStyleBar() {
    const bar = $('styleBar');
    const filtered =
      state.activeCategory === 'all'
        ? CONFIG.STYLES
        : CONFIG.STYLES.filter(s => (s.categories || []).indexOf(state.activeCategory) !== -1);

    bar.innerHTML = filtered.map(s => {
      const active = s.id === state.styleId ? ' active' : '';
      const dots = s.swatch
        .map(c => '<i style="background:' + c + '"></i>')
        .join('');
      return (
        '<button class="style-pill' +
        active +
        '" data-style-id="' +
        s.id +
        '" title="' +
        s.name +
        ' · ' +
        s.tagline +
        '">' +
        '<span class="swatch-dots">' +
        dots +
        '</span>' +
        '<span>' +
        s.shortName +
        '</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderPaletteBar() {
    const style = CONFIG.getStyleById(state.styleId);
    const bar = $('paletteBar');
    bar.innerHTML = style.palettes
      .map(p => {
        const active = p.id === state.paletteId ? ' active' : '';
        return (
          '<button class="palette-chip' +
          active +
          '" data-palette-id="' +
          p.id +
          '">' +
          '<span class="dot" style="background:' +
          p.dot +
          '"></span>' +
          '<span>' +
          p.name +
          '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function renderExampleChips() {
    $('exampleChips').innerHTML = CONFIG.EXAMPLES.map(
      ex => '<button class="chip-btn" data-example-id="' + ex.id + '">' + ex.label + '</button>'
    ).join('');
  }

  function renderBadgePresets() {
    $('badgePresets').innerHTML = CONFIG.COVER_BADGE_PRESETS.map(
      b => '<button class="chip-btn" data-badge-preset="' + b + '">' + b + '</button>'
    ).join('');
  }

  function renderSlideList() {
    const list = $('slideList');
    $('slideCountLabel').textContent = String(state.slides.length);

    list.innerHTML = state.slides
      .map((slide, idx) => {
        const active = idx === state.activeSlideIndex ? ' active' : '';
        const role = slide.type === 'cover' ? 'P1 封面' : 'P' + (idx + 1);
        const preview = (slide.title || slide.body || '空白页')
          .replace(/\*\*|==|\r?\n/g, ' ')
          .trim()
          .slice(0, 18);
        const hasImg = slide.images && slide.images.length ? '🖼' + slide.images.length : '';

        return (
          '<div class="slide-item' +
          active +
          '" data-slide-idx="' +
          idx +
          '">' +
          '<span class="slide-num-pill">' +
          role +
          '</span>' +
          '<span class="slide-item-text">' +
          (preview || '空白页') +
          '</span>' +
          (hasImg ? '<span style="font-size:11px;color:var(--ui-muted)">' + hasImg + '</span>' : '') +
          '<div class="slide-item-badges">' +
          (idx > 0
            ? '<button class="mini-icon-btn" data-action="up" data-idx="' + idx + '" title="上移">↑</button>'
            : '') +
          (idx < state.slides.length - 1
            ? '<button class="mini-icon-btn" data-action="down" data-idx="' + idx + '" title="下移">↓</button>'
            : '') +
          (state.slides.length > 1
            ? '<button class="mini-icon-btn" data-action="del" data-idx="' + idx + '" title="删除此页">×</button>'
            : '') +
          '</div></div>'
        );
      })
      .join('');
  }

  function renderStageAndFilmstrip() {
    const slide = getActiveSlide();
    if (!slide) return;
    const style = CONFIG.getStyleById(state.styleId);
    const total = state.slides.length;
    const opts = { showPageNum: state.showPageNum, isExport: false };

    $('stagePageBadge').textContent =
      'P' + (state.activeSlideIndex + 1) + ' · ' + (slide.type === 'cover' ? '封面页' : '正文页');
    $('stageStyleName').textContent = style.name;

    // Main canvas
    $('liveCanvasMount').innerHTML = RENDERER.renderSlideHTML(
      slide,
      state.activeSlideIndex,
      total,
      state.styleId,
      state.paletteId,
      opts
    );

    // Update Export ZIP button count
    $('btnExportZip').textContent = '📦 打包 ZIP (' + total + '张)';

    // Filmstrip
    $('filmstrip').innerHTML = state.slides
      .map((s, idx) => {
        const active = idx === state.activeSlideIndex ? ' active' : '';
        const html = RENDERER.renderSlideHTML(s, idx, total, state.styleId, state.paletteId, opts);
        return (
          '<div class="thumb-wrap' +
          active +
          '" data-thumb-idx="' +
          idx +
          '">' +
          '<div class="thumb-frame"><div class="thumb-scaler">' +
          html +
          '</div></div>' +
          '<span class="thumb-label">' +
          (s.type === 'cover' ? 'P1 封面' : 'P' + (idx + 1)) +
          '</span></div>'
        );
      })
      .join('');
  }

  function syncInspector() {
    const slide = getActiveSlide();
    if (!slide) return;
    const isCover = slide.type === 'cover';

    $('coverInspector').classList.toggle('hidden', !isCover);
    $('bodyInspector').classList.toggle('hidden', isCover);

    if (isCover) {
      $('editBadge').value = slide.badge || '';
      $('editAnchorNum').value = slide.anchorNum || '';
      $('editCoverTitle').value = slide.title || '';
      $('editCoverSub').value = slide.subtitle || '';
      $('editFooterCta').value = slide.footerCta || '';

      document.querySelectorAll('#coverLayoutGrid .seg-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.coverLayout === (slide.coverLayout || 'bold'));
      });
    } else {
      $('editEyebrow').value = slide.eyebrow || '';
      $('editBodyTitle').value = slide.title || '';
      $('editBodyText').value = slide.body || '';
    }

    const fontScale = slide.fontScale || 100;
    $('rangeFontScale').value = String(fontScale);
    $('valFontScale').textContent = fontScale + '%';

    // Sync Image Inspector
    const images = slide.images || [];
    const imgS = slide.imgSettings || PARSER.createDefaultImageSettings();
    const hasImages = images.length > 0;

    $('imgThumbList').classList.toggle('hidden', !hasImages);
    $('imgControlsWrap').classList.toggle('hidden', !hasImages);

    if (hasImages) {
      $('imgThumbList').innerHTML = images
        .map(
          (img, idx) =>
            '<div class="img-thumb-card">' +
            '<img src="' +
            img.dataUrl +
            '" alt="" />' +
            '<button class="img-thumb-del" data-del-img="' +
            idx +
            '" title="移除图片">×</button>' +
            '</div>'
        )
        .join('');

      // On cover slide, layout is controlled by coverLayoutGrid ('topImage' / 'fullBg')
      $('bodyImgLayoutField').classList.toggle('hidden', isCover);

      document.querySelectorAll('#imgLayoutGrid .seg-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.imgLayout === (imgS.layout || 'top'));
      });
      document.querySelectorAll('#imgFitGrid .seg-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.imgFit === (imgS.fit || 'contain'));
      });
      document.querySelectorAll('#imgGridModeGrid .seg-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.gridMode === (imgS.gridMode || 'auto'));
      });

      $('imgGridModeField').classList.toggle('hidden', images.length < 2);

      const isBgMode = (isCover && slide.coverLayout === 'fullBg') || (!isCover && imgS.layout === 'bg');
      const isOnlyMode = !isCover && imgS.layout === 'only';
      $('imgSizePctField').classList.toggle('hidden', isBgMode || isOnlyMode);
      $('imgOverlayField').classList.toggle('hidden', !isBgMode);

      $('rangeImgSizePct').value = String(imgS.sizePct || 48);
      $('valImgSizePct').textContent = (imgS.sizePct || 48) + '%';

      $('rangeImgScale').value = String(imgS.scale || 100);
      $('valImgScale').textContent = (imgS.scale || 100) + '%';

      $('rangeImgRadius').value = String(typeof imgS.radius === 'number' ? imgS.radius : 12);
      $('valImgRadius').textContent = (typeof imgS.radius === 'number' ? imgS.radius : 12) + 'px';

      $('rangeImgPosX').value = String(typeof imgS.posX === 'number' ? imgS.posX : 50);
      $('valImgPosX').textContent = (typeof imgS.posX === 'number' ? imgS.posX : 50) + '%';

      $('rangeImgPosY').value = String(typeof imgS.posY === 'number' ? imgS.posY : 50);
      $('valImgPosY').textContent = (typeof imgS.posY === 'number' ? imgS.posY : 50) + '%';

      $('rangeImgOverlay').value = String(imgS.overlay || 52);
      $('valImgOverlay').textContent = (imgS.overlay || 52) + '%';
    }
  }

  function renderLayoutMode() {
    const ws = $('workspace');
    const isWriter = state.layoutMode === 'writer';
    ws.classList.toggle('mode-writer', isWriter);
    ws.classList.toggle('drawer-open', isWriter && state.drawerOpen);

    document.querySelectorAll('#layoutSwitch .layout-switch-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.layoutMode === state.layoutMode);
    });
    const drawerBtn = $('btnToggleDrawer');
    if (drawerBtn) {
      drawerBtn.classList.toggle('hidden', !isWriter);
      drawerBtn.textContent = state.drawerOpen ? '✕ 收起精调' : '⚙ 插图 / 精调';
    }
  }

  function updateCopyCharStat() {
    const stat = $('copyCharStat');
    if (!stat) return;
    const chars = (state.rawCopy || '').replace(/\s+/g, '').length;
    stat.textContent = chars + ' 字 · ' + state.slides.length + ' 页';
  }

  function renderAll() {
    renderLayoutMode();
    renderCategoryBar();
    renderStyleBar();
    renderPaletteBar();
    renderSlideList();
    renderStageAndFilmstrip();
    syncInspector();
    updateCopyCharStat();
    scheduleSave();
  }

  // ==================== Image Loading & Processing ====================

  function readImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = function (e) {
        const dataUrl = e.target.result;
        const img = new Image();
        img.onload = function () {
          // Gently downscale massive >2400px originals to save memory while staying ultra-sharp for 1242px export
          const maxSide = 2000;
          let w = img.naturalWidth;
          let h = img.naturalHeight;
          if (w > maxSide || h > maxSide) {
            const ratio = Math.min(maxSide / w, maxSide / h);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(w * ratio);
            canvas.height = Math.round(h * ratio);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve({
              id: PARSER.uid('img'),
              name: file.name || 'pasted.png',
              dataUrl: canvas.toDataURL('image/jpeg', 0.92),
              width: canvas.width,
              height: canvas.height
            });
          } else {
            resolve({
              id: PARSER.uid('img'),
              name: file.name || 'pasted.png',
              dataUrl: dataUrl,
              width: w,
              height: h
            });
          }
        };
        img.onerror = reject;
        img.src = dataUrl;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function addImagesToActiveSlide(fileList) {
    const slide = getActiveSlide();
    if (!slide) return;
    const files = Array.prototype.slice
      .call(fileList || [])
      .filter(f => f && f.type && f.type.indexOf('image/') === 0);

    if (!files.length) return;

    const currentCount = (slide.images || []).length;
    const remaining = Math.max(0, 4 - currentCount);
    if (remaining === 0) {
      showToast('单页最多插入 4 张图片，可先删掉一张或新增一页');
      return;
    }

    const toAdd = files.slice(0, remaining);
    const loaded = [];
    for (let i = 0; i < toAdd.length; i++) {
      try {
        loaded.push(await readImageFile(toAdd[i]));
      } catch (e) {
        console.warn('Image read failed:', e);
      }
    }
    if (!loaded.length) return;

    slide.images = (slide.images || []).concat(loaded);
    if (!slide.imgSettings) slide.imgSettings = PARSER.createDefaultImageSettings();

    // Auto-switch cover to 'topImage' if user adds an image to a text-only cover!
    if (slide.type === 'cover' && slide.coverLayout !== 'topImage' && slide.coverLayout !== 'fullBg') {
      slide.coverLayout = 'topImage';
    }

    renderSlideList();
    renderStageAndFilmstrip();
    syncInspector();
    scheduleSave();
    showToast('已插入 ' + loaded.length + ' 张图片（原比例完整展示）');
  }

  // ==================== Direct Canvas Image Dragging ====================

  function bindCanvasImageDrag() {
    const mount = $('liveCanvasMount');
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origPosX = 50;
    let origPosY = 50;

    mount.addEventListener('mousedown', e => {
      const cell = e.target.closest('[data-draggable-img]');
      if (!cell) return;
      const slide = getActiveSlide();
      if (!slide || !slide.images || !slide.images.length) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      const imgS = slide.imgSettings || PARSER.createDefaultImageSettings();
      origPosX = typeof imgS.posX === 'number' ? imgS.posX : 50;
      origPosY = typeof imgS.posY === 'number' ? imgS.posY : 50;
      e.preventDefault();
    });

    window.addEventListener('mousemove', e => {
      if (!dragging) return;
      const slide = getActiveSlide();
      if (!slide) return;
      if (!slide.imgSettings) slide.imgSettings = PARSER.createDefaultImageSettings();
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      slide.imgSettings.posX = Math.max(0, Math.min(100, Math.round(origPosX - dx * 0.45)));
      slide.imgSettings.posY = Math.max(0, Math.min(100, Math.round(origPosY - dy * 0.45)));
      $('rangeImgPosX').value = String(slide.imgSettings.posX);
      $('valImgPosX').textContent = slide.imgSettings.posX + '%';
      $('rangeImgPosY').value = String(slide.imgSettings.posY);
      $('valImgPosY').textContent = slide.imgSettings.posY + '%';
      renderStageAndFilmstrip();
    });

    window.addEventListener('mouseup', () => {
      if (dragging) {
        dragging = false;
        scheduleSave();
      }
    });
  }

  // ==================== Event Bindings ====================

  function bindEvents() {
    function applyStyle(newStyleId) {
      const styleCfg = CONFIG.getStyleById(newStyleId);
      const prevStyleCfg = CONFIG.getStyleById(state.styleId);
      state.styleId = styleCfg.id;
      state.paletteId = styleCfg.palettes[0].id;
      const cover = state.slides[0];
      if (cover && cover.type === 'cover') {
        const isDefaultBadge = !cover.badge || CONFIG.STYLES.some(s => s.defaultBadge === cover.badge);
        if (isDefaultBadge) cover.badge = styleCfg.defaultBadge;
        const isDefaultCta =
          cover.footerCta && (cover.footerCta === prevStyleCfg.defaultFooterCta || CONFIG.STYLES.some(s => s.defaultFooterCta === cover.footerCta));
        if (isDefaultCta) cover.footerCta = styleCfg.defaultFooterCta;
      }
    }

    // 0. Category filter tabs
    $('categoryBar').addEventListener('click', e => {
      const btn = e.target.closest('[data-cat-id]');
      if (!btn) return;
      const newCat = btn.dataset.catId;
      state.activeCategory = newCat;
      if (newCat !== 'all') {
        const matching = CONFIG.STYLES.filter(s => (s.categories || []).indexOf(newCat) !== -1);
        if (matching.length && !matching.some(s => s.id === state.styleId)) {
          applyStyle(matching[0].id);
        }
      }
      renderAll();
    });

    // 1. Style switcher
    $('styleBar').addEventListener('click', e => {
      const btn = e.target.closest('[data-style-id]');
      if (!btn) return;
      const newStyleId = btn.dataset.styleId;
      if (newStyleId === state.styleId) return;
      applyStyle(newStyleId);
      renderAll();
    });

    // 2. Palette switcher
    $('paletteBar').addEventListener('click', e => {
      const btn = e.target.closest('[data-palette-id]');
      if (!btn) return;
      state.paletteId = btn.dataset.paletteId;
      renderPaletteBar();
      renderStageAndFilmstrip();
      scheduleSave();
    });

    // 3. Page number toggle
    $('togglePageNum').addEventListener('change', e => {
      state.showPageNum = e.target.checked;
      renderStageAndFilmstrip();
      scheduleSave();
    });

    // 4. Example presets
    $('exampleChips').addEventListener('click', e => {
      const btn = e.target.closest('[data-example-id]');
      if (!btn) return;
      const ex = CONFIG.EXAMPLES.find(x => x.id === btn.dataset.exampleId);
      if (!ex) return;
      state.rawCopy = ex.copy;
      $('rawCopyInput').value = ex.copy;
      if (ex.styleId) {
        const s = CONFIG.getStyleById(ex.styleId);
        state.styleId = s.id;
        state.paletteId = s.palettes[0].id;
        if (state.activeCategory !== 'all' && (s.categories || []).indexOf(state.activeCategory) === -1) {
          state.activeCategory = (s.categories && s.categories[0]) || 'all';
        }
      }
      state.slides = PARSER.parseCopyToSlides(ex.copy, CONFIG.getStyleById(state.styleId), []);
      state.activeSlideIndex = 0;
      renderAll();
      showToast('已载入示例：' + ex.label);
    });

    // 5. Raw copy input (debounced live smart split)
    $('rawCopyInput').addEventListener('input', e => {
      state.rawCopy = e.target.value;
      clearTimeout(parseTimer);
      parseTimer = setTimeout(() => {
        const styleCfg = CONFIG.getStyleById(state.styleId);
        state.slides = PARSER.parseCopyToSlides(state.rawCopy, styleCfg, state.slides);
        if (state.activeSlideIndex >= state.slides.length) {
          state.activeSlideIndex = Math.max(0, state.slides.length - 1);
        }
        renderSlideList();
        renderStageAndFilmstrip();
        syncInspector();
        updateCopyCharStat();
        scheduleSave();
      }, 220);
    });

    // Layout mode switcher (3-col vs 50/50 writer split)
    $('layoutSwitch').addEventListener('click', e => {
      const btn = e.target.closest('[data-layout-mode]');
      if (!btn) return;
      state.layoutMode = btn.dataset.layoutMode;
      if (state.layoutMode !== 'writer') state.drawerOpen = false;
      renderLayoutMode();
      scheduleSave();
      showToast(state.layoutMode === 'writer' ? '已切换至 50/50 长文双栏模式' : '已切换至三栏精调模式');
    });

    $('btnToggleDrawer').addEventListener('click', () => {
      state.drawerOpen = !state.drawerOpen;
      renderLayoutMode();
    });

    $('btnCloseDrawer').addEventListener('click', () => {
      state.drawerOpen = false;
      renderLayoutMode();
    });

    // Copy editor helpers: insert --- page break & wrap **highlight**
    $('btnInsertBreak').addEventListener('click', () => {
      const ta = $('rawCopyInput');
      const start = ta.selectionStart || 0;
      const end = ta.selectionEnd || 0;
      const val = ta.value;
      const snippet = '\n\n---\n\n';
      ta.value = val.slice(0, start) + snippet + val.slice(end);
      ta.selectionStart = ta.selectionEnd = start + snippet.length;
      ta.focus();
      ta.dispatchEvent(new Event('input'));
      showToast('已插入手动分页符 ---');
    });

    $('btnWrapHighlight').addEventListener('click', () => {
      const ta = $('rawCopyInput');
      const start = ta.selectionStart || 0;
      const end = ta.selectionEnd || 0;
      const val = ta.value;
      const selected = val.slice(start, end) || '重点内容';
      const wrapped = '**' + selected + '**';
      ta.value = val.slice(0, start) + wrapped + val.slice(end);
      ta.selectionStart = start + 2;
      ta.selectionEnd = start + 2 + selected.length;
      ta.focus();
      ta.dispatchEvent(new Event('input'));
    });

    $('btnReparse').addEventListener('click', () => {
      const styleCfg = CONFIG.getStyleById(state.styleId);
      state.slides = PARSER.parseCopyToSlides(state.rawCopy, styleCfg, state.slides);
      state.activeSlideIndex = 0;
      renderAll();
      showToast('已按文案重新智能拆分为 ' + state.slides.length + ' 页');
    });

    // 6. Add / reorder / delete slides
    $('btnAddBody').addEventListener('click', () => {
      const newSlide = PARSER.createSlide({
        type: 'body',
        eyebrow: 'PART ' + String(state.slides.length).padStart(2, '0'),
        title: '新增干货小节',
        body: '在这里输入本页正文内容，支持 **重点高亮** 和列表要点。'
      });
      state.slides.push(newSlide);
      state.activeSlideIndex = state.slides.length - 1;
      renderAll();
    });

    $('btnAddPhoto').addEventListener('click', () => {
      const newSlide = PARSER.createSlide({
        type: 'body',
        eyebrow: 'GALLERY',
        title: '图片说明（可留空）',
        body: '',
        imgSettings: Object.assign(PARSER.createDefaultImageSettings(), { layout: 'only', fit: 'contain' })
      });
      state.slides.push(newSlide);
      state.activeSlideIndex = state.slides.length - 1;
      renderAll();
      showToast('已新增纯图页，点击右侧上传或直接 Ctrl+V 粘贴图片');
    });

    $('slideList').addEventListener('click', e => {
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        const idx = parseInt(actionBtn.dataset.idx, 10);
        const action = actionBtn.dataset.action;
        if (action === 'up' && idx > 0) {
          const tmp = state.slides[idx - 1];
          state.slides[idx - 1] = state.slides[idx];
          state.slides[idx] = tmp;
          normalizeSlideRoles();
          state.activeSlideIndex = idx - 1;
          renderAll();
        } else if (action === 'down' && idx < state.slides.length - 1) {
          const tmp = state.slides[idx + 1];
          state.slides[idx + 1] = state.slides[idx];
          state.slides[idx] = tmp;
          normalizeSlideRoles();
          state.activeSlideIndex = idx + 1;
          renderAll();
        } else if (action === 'del' && state.slides.length > 1) {
          state.slides.splice(idx, 1);
          normalizeSlideRoles();
          state.activeSlideIndex = Math.min(state.activeSlideIndex, state.slides.length - 1);
          renderAll();
        }
        return;
      }

      const item = e.target.closest('[data-slide-idx]');
      if (item) {
        state.activeSlideIndex = parseInt(item.dataset.slideIdx, 10);
        renderSlideList();
        renderStageAndFilmstrip();
        syncInspector();
        scheduleSave();
      }
    });

    // Filmstrip click
    $('filmstrip').addEventListener('click', e => {
      const thumb = e.target.closest('[data-thumb-idx]');
      if (!thumb) return;
      state.activeSlideIndex = parseInt(thumb.dataset.thumbIdx, 10);
      renderSlideList();
      renderStageAndFilmstrip();
      syncInspector();
      scheduleSave();
    });

    // 7. Cover Inspector Controls
    $('coverLayoutGrid').addEventListener('click', e => {
      const btn = e.target.closest('[data-cover-layout]');
      if (!btn) return;
      const slide = getActiveSlide();
      if (!slide) return;
      slide.coverLayout = btn.dataset.coverLayout;
      renderStageAndFilmstrip();
      syncInspector();
      scheduleSave();
    });

    $('badgePresets').addEventListener('click', e => {
      const btn = e.target.closest('[data-badge-preset]');
      if (!btn) return;
      const slide = getActiveSlide();
      if (!slide) return;
      slide.badge = btn.dataset.badgePreset;
      $('editBadge').value = slide.badge;
      renderStageAndFilmstrip();
      scheduleSave();
    });

    function bindSlideField(inputId, prop) {
      $(inputId).addEventListener('input', e => {
        const slide = getActiveSlide();
        if (!slide) return;
        slide[prop] = e.target.value;
        renderSlideList();
        renderStageAndFilmstrip();
        scheduleSave();
      });
    }

    bindSlideField('editBadge', 'badge');
    bindSlideField('editAnchorNum', 'anchorNum');
    bindSlideField('editCoverTitle', 'title');
    bindSlideField('editCoverSub', 'subtitle');
    bindSlideField('editFooterCta', 'footerCta');
    bindSlideField('editEyebrow', 'eyebrow');
    bindSlideField('editBodyTitle', 'title');
    bindSlideField('editBodyText', 'body');

    $('rangeFontScale').addEventListener('input', e => {
      const slide = getActiveSlide();
      if (!slide) return;
      slide.fontScale = parseInt(e.target.value, 10);
      $('valFontScale').textContent = slide.fontScale + '%';
      renderStageAndFilmstrip();
      scheduleSave();
    });

    // 8. Image Upload, Drag-and-Drop & Ctrl+V Paste
    $('uploadBox').addEventListener('click', () => $('imageFileInput').click());
    $('imageFileInput').addEventListener('change', e => {
      addImagesToActiveSlide(e.target.files);
      e.target.value = '';
    });

    // Drag-and-drop onto canvas shell or upload box
    const dropTargets = [$('canvasShell'), $('uploadBox')];
    dropTargets.forEach(target => {
      target.addEventListener('dragover', e => {
        e.preventDefault();
        $('canvasShell').classList.add('drag-over');
      });
      target.addEventListener('dragleave', () => {
        $('canvasShell').classList.remove('drag-over');
      });
      target.addEventListener('drop', e => {
        e.preventDefault();
        $('canvasShell').classList.remove('drag-over');
        if (e.dataTransfer && e.dataTransfer.files) {
          addImagesToActiveSlide(e.dataTransfer.files);
        }
      });
    });

    // Global Ctrl+V paste image
    document.addEventListener('paste', e => {
      const items = (e.clipboardData && e.clipboardData.items) || [];
      const imgFiles = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.indexOf('image/') === 0) {
          const f = items[i].getAsFile();
          if (f) imgFiles.push(f);
        }
      }
      if (imgFiles.length) {
        e.preventDefault();
        addImagesToActiveSlide(imgFiles);
      }
    });

    // Delete inserted image
    $('imgThumbList').addEventListener('click', e => {
      const delBtn = e.target.closest('[data-del-img]');
      if (!delBtn) return;
      const slide = getActiveSlide();
      if (!slide || !slide.images) return;
      const idx = parseInt(delBtn.dataset.delImg, 10);
      slide.images.splice(idx, 1);
      if (slide.images.length === 0 && slide.type === 'cover' && (slide.coverLayout === 'topImage' || slide.coverLayout === 'fullBg')) {
        slide.coverLayout = 'bold';
      }
      renderSlideList();
      renderStageAndFilmstrip();
      syncInspector();
      scheduleSave();
    });

    // Image layout / fit / grid controls
    $('imgLayoutGrid').addEventListener('click', e => {
      const btn = e.target.closest('[data-img-layout]');
      if (!btn) return;
      const slide = getActiveSlide();
      if (!slide) return;
      if (!slide.imgSettings) slide.imgSettings = PARSER.createDefaultImageSettings();
      slide.imgSettings.layout = btn.dataset.imgLayout;
      renderStageAndFilmstrip();
      syncInspector();
      scheduleSave();
    });

    $('imgFitGrid').addEventListener('click', e => {
      const btn = e.target.closest('[data-img-fit]');
      if (!btn) return;
      const slide = getActiveSlide();
      if (!slide) return;
      if (!slide.imgSettings) slide.imgSettings = PARSER.createDefaultImageSettings();
      slide.imgSettings.fit = btn.dataset.imgFit;
      renderStageAndFilmstrip();
      syncInspector();
      scheduleSave();
    });

    $('imgGridModeGrid').addEventListener('click', e => {
      const btn = e.target.closest('[data-grid-mode]');
      if (!btn) return;
      const slide = getActiveSlide();
      if (!slide) return;
      if (!slide.imgSettings) slide.imgSettings = PARSER.createDefaultImageSettings();
      slide.imgSettings.gridMode = btn.dataset.gridMode;
      renderStageAndFilmstrip();
      syncInspector();
      scheduleSave();
    });

    function bindImgRange(rangeId, valId, prop, suffix) {
      $(rangeId).addEventListener('input', e => {
        const slide = getActiveSlide();
        if (!slide) return;
        if (!slide.imgSettings) slide.imgSettings = PARSER.createDefaultImageSettings();
        const v = parseInt(e.target.value, 10);
        slide.imgSettings[prop] = v;
        $(valId).textContent = v + suffix;
        renderStageAndFilmstrip();
        scheduleSave();
      });
    }

    bindImgRange('rangeImgSizePct', 'valImgSizePct', 'sizePct', '%');
    bindImgRange('rangeImgScale', 'valImgScale', 'scale', '%');
    bindImgRange('rangeImgRadius', 'valImgRadius', 'radius', 'px');
    bindImgRange('rangeImgPosX', 'valImgPosX', 'posX', '%');
    bindImgRange('rangeImgPosY', 'valImgPosY', 'posY', '%');
    bindImgRange('rangeImgOverlay', 'valImgOverlay', 'overlay', '%');

    $('btnResetImg').addEventListener('click', () => {
      const slide = getActiveSlide();
      if (!slide) return;
      const keepLayout = slide.imgSettings ? slide.imgSettings.layout : 'top';
      slide.imgSettings = Object.assign(PARSER.createDefaultImageSettings(), { layout: keepLayout });
      renderStageAndFilmstrip();
      syncInspector();
      scheduleSave();
      showToast('已重置本页图片排版参数');
    });

    // 9. Export Buttons
    $('btnExportOne').addEventListener('click', async () => {
      const slide = getActiveSlide();
      if (!slide) return;
      showExportModal('正在渲染第 ' + (state.activeSlideIndex + 1) + ' 张高清 PNG...');
      try {
        await EXPORTER.exportSinglePng(
          slide,
          state.activeSlideIndex,
          state.slides.length,
          state.styleId,
          state.paletteId,
          { showPageNum: state.showPageNum }
        );
        showToast('✅ 高清 PNG 已导出（1242×1656）');
      } catch (err) {
        console.error(err);
        showToast('导出失败：' + (err && err.message ? err.message : '请重试'));
      } finally {
        hideExportModal();
      }
    });

    $('btnCopyImg').addEventListener('click', async () => {
      const slide = getActiveSlide();
      if (!slide) return;
      showExportModal('正在生成并复制到剪贴板...');
      try {
        await EXPORTER.copySlideToClipboard(
          slide,
          state.activeSlideIndex,
          state.slides.length,
          state.styleId,
          state.paletteId,
          { showPageNum: state.showPageNum }
        );
        showToast('✅ 已复制到剪贴板，可直接 Ctrl+V 粘贴');
      } catch (err) {
        console.error(err);
        showToast('⚠️ ' + (err && err.message ? err.message : '当前环境不支持复制图片，请点击下载 PNG'));
      } finally {
        hideExportModal();
      }
    });

    $('btnExportZip').addEventListener('click', async () => {
      if (!state.slides.length) return;
      showExportModal('准备批量打包 ' + state.slides.length + ' 张高清图片...');
      try {
        await EXPORTER.exportAllZip(
          state.slides,
          state.styleId,
          state.paletteId,
          { showPageNum: state.showPageNum },
          (cur, total) => {
            showExportModal('正在高清渲染第 ' + cur + ' / ' + total + ' 张...');
          }
        );
        showToast('✅ 全部 ' + state.slides.length + ' 张高清图已打包下载！');
      } catch (err) {
        console.error(err);
        showToast('打包失败：' + (err && err.message ? err.message : '请重试'));
      } finally {
        hideExportModal();
      }
    });

    bindCanvasImageDrag();
  }

  function normalizeSlideRoles() {
    state.slides.forEach((s, i) => {
      s.type = i === 0 ? 'cover' : 'body';
    });
  }

  // ==================== Initialization ====================

  async function init() {
    renderExampleChips();
    renderBadgePresets();
    bindEvents();

    const saved = await STORAGE.loadState();
    if (saved && Array.isArray(saved.slides) && saved.slides.length) {
      state.rawCopy = saved.rawCopy || '';
      state.activeCategory = saved.activeCategory || 'all';
      state.layoutMode = saved.layoutMode || 'standard';
      state.styleId = saved.styleId || 'memo';
      state.paletteId = saved.paletteId || CONFIG.getStyleById(state.styleId).palettes[0].id;
      state.showPageNum = saved.showPageNum !== false;
      state.activeSlideIndex = saved.activeSlideIndex || 0;
      state.slides = saved.slides;
    } else {
      const def = CONFIG.EXAMPLES[0];
      state.rawCopy = def.copy;
      state.styleId = def.styleId;
      state.paletteId = CONFIG.getStyleById(def.styleId).palettes[0].id;
      state.slides = PARSER.parseCopyToSlides(def.copy, CONFIG.getStyleById(def.styleId), []);
      state.activeSlideIndex = 0;
    }

    $('rawCopyInput').value = state.rawCopy;
    $('togglePageNum').checked = state.showPageNum;
    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
