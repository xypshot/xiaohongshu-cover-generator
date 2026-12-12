/**
 * XHS Studio - High-Craft Card Renderer
 * Renders 8 fixed Xiaohongshu visual styles x 3 palettes x 4 punchy cover modes
 * x 6 unconstrained-aspect-ratio image+text layouts on a 414x552 (3:4 -> 1242x1660 @3x) canvas.
 */
(function (global) {
  'use strict';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInline(text, isCoverTitle) {
    let s = escapeHtml(text);
    // Support **highlight** and ==highlight==; keep short cover highlights intact on one clean block
    const replacer = function (_, inner) {
      const cls = isCoverTitle && inner.length <= 10 ? 'xhs-hl xhs-hl-nowrap' : 'xhs-hl';
      return '<mark class="' + cls + '">' + inner + '</mark>';
    };
    s = s.replace(/\*\*([^*]+)\*\*/g, replacer);
    s = s.replace(/==([^=]+)==/g, replacer);
    return s;
  }

  function formatTitleLines(title, isCoverTitle) {
    if (!title) return '';
    return title
      .split(/\r?\n/)
      .map(line => formatInline(line, isCoverTitle))
      .join('<br/>');
  }

  function calcCoverTitleSize(title, coverLayout, fontScale) {
    const plain = (title || '').replace(/\*\*|==|\s/g, '');
    const len = plain.length;
    let base = 46;
    if (coverLayout === 'topImage') {
      base = len <= 10 ? 38 : len <= 18 ? 33 : len <= 26 ? 28 : 24;
    } else if (coverLayout === 'number') {
      base = len <= 10 ? 44 : len <= 16 ? 38 : len <= 24 ? 32 : 27;
    } else {
      base = len <= 8 ? 54 : len <= 14 ? 46 : len <= 22 ? 39 : len <= 30 ? 33 : 28;
    }
    return Math.round(base * ((fontScale || 100) / 100));
  }

  function renderRichBody(bodyText, styleId) {
    if (!bodyText || !bodyText.trim()) return '';
    const lines = bodyText.split(/\r?\n/);
    const blocks = [];
    let listItems = [];

    function flushList() {
      if (!listItems.length) return;
      blocks.push('<ul class="xhs-list">' + listItems.join('') + '</ul>');
      listItems = [];
    }

    lines.forEach(rawLine => {
      const line = rawLine.trim();
      if (!line) {
        flushList();
        return;
      }

      // Quote line (> ...)
      if (/^>\s*/.test(line)) {
        flushList();
        const content = line.replace(/^>\s*/, '');
        blocks.push('<div class="xhs-quote">' + formatInline(content) + '</div>');
        return;
      }

      // Pros / Cons comparison callouts (✅ / ❌)
      if (/^✅/.test(line)) {
        flushList();
        blocks.push(
          '<div class="xhs-callout xhs-callout-good"><span class="xhs-callout-ic">✅</span><span>' +
            formatInline(line.replace(/^✅\s*/, '')) +
            '</span></div>'
        );
        return;
      }
      if (/^❌/.test(line)) {
        flushList();
        blocks.push(
          '<div class="xhs-callout xhs-callout-bad"><span class="xhs-callout-ic">❌</span><span>' +
            formatInline(line.replace(/^❌\s*/, '')) +
            '</span></div>'
        );
        return;
      }

      // Bullet or numbered list
      const bulletMatch = line.match(/^(?:[-•·*]|☑|✓)\s+(.+)$/);
      const numMatch = line.match(/^(\d{1,2})[、.．)]\s+(.+)$/);
      if (bulletMatch) {
        const marker = styleId === 'memo' ? '☑' : styleId === 'swiss' ? '▪' : '•';
        listItems.push(
          '<li><span class="xhs-li-mark">' + marker + '</span><span>' + formatInline(bulletMatch[1]) + '</span></li>'
        );
        return;
      }
      if (numMatch) {
        listItems.push(
          '<li><span class="xhs-li-num">' +
            numMatch[1].padStart(2, '0') +
            '</span><span>' +
            formatInline(numMatch[2]) +
            '</span></li>'
        );
        return;
      }

      flushList();
      blocks.push('<p class="xhs-p">' + formatInline(line) + '</p>');
    });

    flushList();
    return blocks.join('');
  }

  function renderTags(tags) {
    if (!tags || !tags.length) return '';
    return (
      '<div class="xhs-tags">' +
      tags.map(t => '<span class="xhs-tag">' + escapeHtml(t) + '</span>').join('') +
      '</div>'
    );
  }

  function buildImageElement(img, imgSettings, isBg) {
    const s = imgSettings || {};
    const fit = isBg ? 'cover' : s.fit || 'contain';
    const posX = typeof s.posX === 'number' ? s.posX : 50;
    const posY = typeof s.posY === 'number' ? s.posY : 50;
    const scale = typeof s.scale === 'number' ? s.scale / 100 : 1;
    const radius = isBg ? 0 : typeof s.radius === 'number' ? s.radius : 12;

    const imgStyle = [
      'object-fit:' + fit,
      'object-position:' + posX + '% ' + posY + '%',
      'transform:scale(' + scale.toFixed(2) + ')',
      'transform-origin:' + posX + '% ' + posY + '%',
      'border-radius:' + radius + 'px'
    ].join(';');

    return (
      '<div class="xhs-img-cell" data-draggable-img="1" style="border-radius:' +
      radius +
      'px">' +
      '<img src="' +
      img.dataUrl +
      '" alt="" style="' +
      imgStyle +
      '" draggable="false" />' +
      '</div>'
    );
  }

  function buildImagesGrid(images, imgSettings, styleId, isFrame) {
    const s = imgSettings || {};
    const count = images.length;
    const gridMode = s.gridMode || 'auto';
    let gridClass = 'xhs-img-grid count-' + Math.min(count, 4) + ' mode-' + gridMode;
    const radius = typeof s.radius === 'number' ? s.radius : 12;

    const cells = images.slice(0, 4).map(img => buildImageElement(img, s, false)).join('');
    const inner = '<div class="' + gridClass + '">' + cells + '</div>';

    if (!isFrame) {
      return '<div class="xhs-media-box fit-' + (s.fit || 'contain') + '" style="border-radius:' + radius + 'px">' + inner + '</div>';
    }

    // Style-bespoke decorative frames for "画框/窗口插卡" mode
    if (styleId === 'bento' || styleId === 'terminal') {
      const winTitle = styleId === 'terminal' ? '~/output/preview.png' : 'PREVIEW.PNG';
      return (
        '<div class="xhs-frame-macos">' +
        '<div class="xhs-macos-bar"><span class="d r"></span><span class="d y"></span><span class="d g"></span><span class="xhs-macos-title">' +
        winTitle +
        '</span></div>' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div></div>'
      );
    }
    if (styleId === 'ailab') {
      return (
        '<div class="xhs-frame-ailab">' +
        '<div class="xhs-ailab-bar"><span class="xhs-ailab-dot"></span><span>FIG · VISUAL OUTPUT</span></div>' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div></div>'
      );
    }
    if (styleId === 'sport') {
      return (
        '<div class="xhs-frame-sport">' +
        '<div class="xhs-sport-tag">LIVE ACTION</div>' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div></div>'
      );
    }
    if (styleId === 'outdoor') {
      return (
        '<div class="xhs-frame-outdoor">' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div>' +
        '<div class="xhs-outdoor-bar"><span>FIELD SPEC</span><span>31.23°N · 121.47°E</span></div>' +
        '</div>'
      );
    }
    if (styleId === 'blueprint') {
      return (
        '<div class="xhs-frame-blueprint">' +
        '<span class="bp-tick tl"></span><span class="bp-tick tr"></span><span class="bp-tick bl"></span><span class="bp-tick br"></span>' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div>' +
        '<div class="xhs-bp-cap"><span>DWG · FIG 01</span><span>SCALE 1:100</span></div>' +
        '</div>'
      );
    }
    if (styleId === 'concrete') {
      return (
        '<div class="xhs-frame-concrete">' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div>' +
        '<div class="xhs-concrete-cap">PLATE 01 — SPATIAL VIEW</div>' +
        '</div>'
      );
    }
    if (styleId === 'risograph') {
      return (
        '<div class="xhs-frame-riso">' +
        '<span class="riso-reg tl">⊕</span><span class="riso-reg br">⊕</span>' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div></div>'
      );
    }
    if (styleId === 'bauhaus') {
      return (
        '<div class="xhs-frame-bauhaus">' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div></div>'
      );
    }
    if (styleId === 'wabisabi') {
      return (
        '<div class="xhs-frame-wabi">' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div><div class="xhs-wabi-cap">光影 · 空间一隅</div></div>'
      );
    }
    if (styleId === 'braun') {
      return (
        '<div class="xhs-frame-braun">' +
        '<div class="xhs-braun-bezel"><span class="led"></span><span>DISPLAY OUTPUT</span><span>RAW</span></div>' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div></div>'
      );
    }
    if (styleId === 'aura') {
      return (
        '<div class="xhs-frame-aura">' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div></div>'
      );
    }
    if (styleId === 'monocle') {
      return (
        '<div class="xhs-frame-monocle">' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div><div class="xhs-monocle-cap"><span>FIG. 01</span><span>CURATED ARCHIVE</span></div></div>'
      );
    }
    if (styleId === 'cream') {
      return (
        '<div class="xhs-frame-polaroid">' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div>' +
        '<div class="xhs-polaroid-cap">MOMENT · SNAPSHOT</div>' +
        '</div>'
      );
    }
    if (styleId === 'vintage') {
      return (
        '<div class="xhs-frame-film">' +
        '<div class="xhs-film-holes"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div>' +
        '<div class="xhs-film-foot"><span>KODAK PORTRA 400</span><span>12A</span></div>' +
        '</div>'
      );
    }
    if (styleId === 'notebook') {
      return (
        '<div class="xhs-frame-tape">' +
        '<div class="xhs-washi-tape"></div>' +
        '<div class="xhs-frame-inner">' +
        inner +
        '</div></div>'
      );
    }
    return '<div class="xhs-frame-generic"><div class="xhs-frame-inner">' + inner + '</div></div>';
  }

  function renderCoverSlide(slide, index, total, styleConfig, globalOpts) {
    const styleId = styleConfig.id;
    const layout = slide.coverLayout || 'bold';
    const hasImages = Array.isArray(slide.images) && slide.images.length > 0;
    const titleSize = calcCoverTitleSize(slide.title, layout, slide.fontScale);
    const badgeHtml = slide.badge
      ? '<span class="xhs-badge">' + escapeHtml(slide.badge) + '</span>'
      : '';
    const pageBadge =
      globalOpts.showPageNum && total > 1
        ? '<span class="xhs-page-num">' + String(index + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0') + '</span>'
        : '';

    const anchorNum = slide.anchorNum || '01';
    const titleHtml = formatTitleLines(slide.title || '输入标题', true);
    const subtitleHtml = slide.subtitle
      ? '<div class="xhs-cover-sub">' + formatTitleLines(slide.subtitle) + '</div>'
      : '';
    const ctaText = slide.footerCta || (total > 1 ? styleConfig.defaultFooterCta : '');
    const tagsHtml = renderTags(slide.tags);

    // Top chrome bar adapted per style
    let topChrome = '';
    if (styleId === 'memo') {
      topChrome =
        '<div class="xhs-top-bar xhs-memo-bar"><span class="xhs-memo-back">‹ 备忘录</span><div class="xhs-top-right">' +
        badgeHtml +
        pageBadge +
        '</div></div>';
    } else if (styleId === 'editorial') {
      topChrome =
        '<div class="xhs-editorial-banner"><span>' +
        escapeHtml(slide.badge || 'SPECIAL ISSUE') +
        '</span>' +
        (pageBadge || '<span>FEATURE</span>') +
        '</div>';
    } else if (styleId === 'vintage') {
      topChrome =
        '<div class="xhs-vintage-banner"><span>' +
        escapeHtml(slide.badge || '精选特辑') +
        '</span><span>NO.' +
        escapeHtml(anchorNum.replace(/[^\d]/g, '').padStart(2, '0') || '01') +
        '</span></div>';
    } else if (styleId === 'swiss') {
      topChrome =
        '<div class="xhs-swiss-top">' +
        '<div class="xhs-swiss-numbox">' +
        escapeHtml(anchorNum) +
        '</div>' +
        '<div class="xhs-swiss-meta">' +
        badgeHtml +
        pageBadge +
        '</div></div>';
    } else if (styleId === 'terminal') {
      topChrome =
        '<div class="xhs-term-chrome">' +
        '<div class="xhs-term-dots"><span class="r"></span><span class="y"></span><span class="g"></span></div>' +
        '<span class="xhs-term-path">~/ai-studio/' +
        escapeHtml(slide.badge || 'prompt') +
        '</span>' +
        '<div class="xhs-top-right">' +
        pageBadge +
        '</div></div>';
    } else if (styleId === 'ailab') {
      topChrome =
        '<div class="xhs-ailab-top">' +
        '<div class="xhs-ailab-pill"><span class="pulse-dot"></span>' +
        escapeHtml(slide.badge || '🤖 AI 实测报告') +
        '</div>' +
        '<div class="xhs-top-right">' +
        pageBadge +
        '</div></div>';
    } else if (styleId === 'sport') {
      topChrome =
        '<div class="xhs-sport-top">' +
        '<div class="xhs-sport-stripes"><span></span><span></span><span></span></div>' +
        '<div class="xhs-top-bar" style="flex:1">' +
        badgeHtml +
        '<div class="xhs-top-right">' +
        pageBadge +
        '</div></div></div>';
    } else if (styleId === 'outdoor') {
      topChrome =
        '<div class="xhs-outdoor-top">' +
        '<div>' +
        badgeHtml +
        '</div>' +
        '<div class="xhs-outdoor-coord">ALT 1240M · ' +
        (pageBadge || 'LOG') +
        '</div></div>';
    } else if (styleId === 'blueprint') {
      topChrome =
        '<div class="xhs-bp-top">' +
        '<div class="xhs-bp-cell"><strong>' +
        escapeHtml(slide.badge || 'ARCH DRAWING') +
        '</strong><span>DWG NO. A-' +
        escapeHtml(anchorNum.replace(/[^\d]/g, '').padStart(2, '0') || '01') +
        '</span></div>' +
        '<div class="xhs-bp-compass">N ↑</div>' +
        '</div>';
    } else if (styleId === 'concrete') {
      topChrome =
        '<div class="xhs-concrete-top">' +
        '<span class="xhs-concrete-label">' +
        escapeHtml(slide.badge || 'SPATIAL STUDY') +
        '</span>' +
        '<span class="xhs-concrete-rule"></span>' +
        (pageBadge || '<span class="xhs-page-num">ARCHIVE</span>') +
        '</div>';
    } else if (styleId === 'risograph') {
      topChrome =
        '<div class="xhs-riso-top">' +
        '<span class="riso-mark">⊕ ' +
        escapeHtml(slide.badge || 'RISO PRINT · 02') +
        '</span>' +
        '<span class="riso-ink-chips"><i></i><i></i></span>' +
        (pageBadge || '<span class="xhs-page-num">ED.01</span>') +
        '</div>';
    } else if (styleId === 'bauhaus') {
      topChrome =
        '<div class="xhs-bh-top">' +
        '<div class="xhs-bh-tag">' +
        escapeHtml(slide.badge || 'BAUHAUS 1926') +
        '</div>' +
        '<div class="xhs-bh-num">' +
        escapeHtml(anchorNum) +
        '</div></div>';
    } else if (styleId === 'wabisabi') {
      topChrome =
        '<div class="xhs-wabi-top">' +
        '<span class="xhs-wabi-seal">印</span>' +
        '<span class="xhs-wabi-vert">' +
        escapeHtml(slide.badge || '空间与光') +
        '</span>' +
        '</div>';
    } else if (styleId === 'braun') {
      topChrome =
        '<div class="xhs-braun-top">' +
        '<div class="xhs-braun-id"><span class="xhs-braun-led"></span><strong>' +
        escapeHtml(slide.badge || 'MODEL // T-01') +
        '</strong></div>' +
        '<div class="xhs-braun-grille" aria-hidden="true">' +
        '<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>' +
        '</div></div>';
    } else if (styleId === 'aura') {
      topChrome =
        '<div class="xhs-aura-top">' +
        '<span class="xhs-aura-pill">✦ ' +
        escapeHtml(slide.badge || 'AURA EDITION') +
        '</span>' +
        (pageBadge || '<span class="xhs-page-num">01</span>') +
        '</div>';
    } else if (styleId === 'monocle') {
      topChrome =
        '<div class="xhs-mono-header">' +
        '<div class="xhs-mono-cell"><em>ISSUE</em><strong>NO.' +
        escapeHtml(anchorNum.replace(/[^\d]/g, '').padStart(2, '0') || '01') +
        '</strong></div>' +
        '<div class="xhs-mono-cell"><em>SECTION</em><strong>' +
        escapeHtml(slide.badge || 'MONOGRAPH') +
        '</strong></div>' +
        '<div class="xhs-mono-cell right"><em>FOLIO</em><strong>' +
        (total > 1 ? String(index + 1).padStart(2, '0') + '/' + String(total).padStart(2, '0') : '01') +
        '</strong></div></div>';
    } else {
      topChrome =
        '<div class="xhs-top-bar">' +
        '<div>' +
        badgeHtml +
        '</div>' +
        '<div class="xhs-top-right">' +
        pageBadge +
        '</div></div>';
    }

    // Mode 4: Full-bleed background cover with scrim
    if (layout === 'fullBg') {
      const overlay = (slide.imgSettings && slide.imgSettings.overlay) || 55;
      const bgHtml = hasImages
        ? '<div class="xhs-fullbg-media">' + buildImageElement(slide.images[0], slide.imgSettings, true) + '</div>'
        : '<div class="xhs-fullbg-placeholder"></div>';
      const scrimStyle =
        'background:linear-gradient(180deg, rgba(0,0,0,' +
        (overlay * 0.42) / 100 +
        ') 0%, rgba(0,0,0,' +
        (overlay * 0.72) / 100 +
        ') 52%, rgba(0,0,0,' +
        Math.min(0.95, (overlay + 25) / 100) +
        ') 100%)';

      return (
        '<div class="xhs-cover-fullbg">' +
        bgHtml +
        '<div class="xhs-fullbg-scrim" style="' +
        scrimStyle +
        '"></div>' +
        '<div class="xhs-fullbg-content">' +
        '<div class="xhs-top-bar"><div>' +
        badgeHtml +
        '</div><div class="xhs-top-right">' +
        pageBadge +
        '</div></div>' +
        '<div class="xhs-fullbg-bottom">' +
        (!hasImages && !globalOpts.isExport
          ? '<div class="xhs-empty-img-tip">拖入或 Ctrl+V 粘贴一张封面主图，立现全图冲击大片感</div>'
          : '') +
        '<div class="xhs-cover-title" style="font-size:' +
        titleSize +
        'px">' +
        titleHtml +
        '</div>' +
        subtitleHtml +
        (ctaText ? '<div class="xhs-cover-cta xhs-cta-glass"><span>' + escapeHtml(ctaText) + '</span></div>' : tagsHtml) +
        '</div></div></div>'
      );
    }

    // Mode 3: Top Image + Giant Headline below
    if (layout === 'topImage') {
      const sizePct = (slide.imgSettings && slide.imgSettings.sizePct) || 46;
      const mediaArea = hasImages
        ? '<div class="xhs-cover-media-wrap" style="height:' +
          sizePct +
          '%">' +
          buildImagesGrid(slide.images, slide.imgSettings, styleId, true) +
          '</div>'
        : !globalOpts.isExport
          ? '<div class="xhs-cover-media-empty" style="height:' +
            sizePct +
            '%"><span>🖼 点击右侧「添加图片」或直接 Ctrl+V 粘贴封面图（不限比例）</span></div>'
          : '';

      return (
        '<div class="xhs-cover-inner xhs-cover-topimg">' +
        topChrome +
        mediaArea +
        '<div class="xhs-cover-hero compact">' +
        '<div class="xhs-cover-title" style="font-size:' +
        titleSize +
        'px">' +
        titleHtml +
        '</div>' +
        subtitleHtml +
        '</div>' +
        (ctaText
          ? '<div class="xhs-cover-cta"><span>' + escapeHtml(ctaText) + '</span></div>'
          : tagsHtml) +
        '</div>'
      );
    }

    // Mode 2: Giant Anchor Number + Punchy Title
    const numberAnchorHtml =
      layout === 'number'
        ? '<div class="xhs-hero-anchor">' + escapeHtml(anchorNum) + '</div>'
        : '';

    // Decorative background elements for editorial/bento/sport/blueprint/concrete
    const decorHtml =
      styleId === 'bento'
        ? '<div class="xhs-bento-glow g1"></div><div class="xhs-bento-glow g2"></div>'
        : styleId === 'editorial'
          ? '<div class="xhs-editorial-watermark">' + escapeHtml(anchorNum) + '</div>'
          : styleId === 'sport'
            ? '<div class="xhs-sport-slash"></div><div class="xhs-sport-bgnum">' + escapeHtml(anchorNum) + '</div>'
            : styleId === 'blueprint'
              ? '<div class="xhs-bp-frame-lines"><span class="bp-c tl"></span><span class="bp-c tr"></span><span class="bp-c bl"></span><span class="bp-c br"></span></div>'
              : styleId === 'concrete'
                ? '<div class="xhs-concrete-dots"><i></i><i></i><i></i><i></i><i></i><i></i></div>'
                : styleId === 'terminal'
                  ? '<div class="xhs-term-scan"></div>'
                  : styleId === 'risograph'
                    ? '<div class="xhs-grain-layer"></div><div class="xhs-riso-geo g-circle"></div><div class="xhs-riso-geo g-rect"></div><div class="xhs-riso-halftone"></div>'
                    : styleId === 'bauhaus'
                      ? '<div class="xhs-grain-layer subtle"></div><div class="xhs-bh-art"><span class="bh-circle"></span><span class="bh-bar"></span><span class="bh-sq"></span><span class="bh-line"></span></div>'
                      : styleId === 'wabisabi'
                        ? '<div class="xhs-grain-layer"></div><div class="xhs-wabi-beam"></div><div class="xhs-wabi-beam b2"></div>'
                        : styleId === 'braun'
                          ? '<div class="xhs-braun-screws"><i></i><i></i><i></i><i></i></div>'
                          : styleId === 'aura'
                            ? '<div class="xhs-aura-orbs"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div><div class="xhs-grain-layer film"></div><div class="xhs-aura-frame"></div>'
                            : styleId === 'monocle'
                              ? '<div class="xhs-grain-layer subtle"></div><div class="xhs-mono-gridlines"><i></i><i></i><i></i></div>'
                              : '';

    const coverHeroPrefix =
      styleId === 'terminal'
        ? '<div class="xhs-term-cmd"><span class="prompt">$</span> run_insight --topic="featured"</div>'
        : styleId === 'blueprint'
          ? '<div class="xhs-bp-dimline"><span>◄</span><i class="line"></i><em>SCALE 1:100</em><i class="line"></i><span>►</span></div>'
          : '';

    const footerHtml = ctaText
      ? '<div class="xhs-cover-cta"><span>' + escapeHtml(ctaText) + '</span></div>'
      : tagsHtml
        ? '<div class="xhs-cover-footer-tags">' + tagsHtml + '</div>'
        : '';

    return (
      decorHtml +
      '<div class="xhs-cover-inner xhs-cover-' +
      layout +
      '">' +
      topChrome +
      '<div class="xhs-cover-hero">' +
      coverHeroPrefix +
      numberAnchorHtml +
      '<div class="xhs-cover-title" style="font-size:' +
      titleSize +
      'px">' +
      titleHtml +
      '</div>' +
      subtitleHtml +
      '</div>' +
      '<div class="xhs-cover-bottom">' +
      (ctaText && tagsHtml ? '<div class="xhs-cover-mini-tags">' + tagsHtml + '</div>' : '') +
      footerHtml +
      '</div></div>'
    );
  }

  function renderBodySlide(slide, index, total, styleConfig, globalOpts) {
    const styleId = styleConfig.id;
    const hasImages = Array.isArray(slide.images) && slide.images.length > 0;
    const imgS = slide.imgSettings || {};
    const imgLayout = hasImages ? imgS.layout || 'top' : 'none';
    const fontScale = (slide.fontScale || 100) / 100;

    const eyebrow = slide.eyebrow || 'PART ' + String(index).padStart(2, '0');
    const pageStr =
      globalOpts.showPageNum && total > 1
        ? String(index + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0')
        : '';

    const headerHtml =
      styleId === 'memo'
        ? '<div class="xhs-body-head xhs-memo-bar"><span class="xhs-memo-back">‹ 备忘录</span><span class="xhs-page-num">' +
          escapeHtml(pageStr) +
          '</span></div>'
        : '<div class="xhs-body-head"><span class="xhs-eyebrow">' +
          escapeHtml(eyebrow) +
          '</span><span class="xhs-page-num">' +
          escapeHtml(pageStr) +
          '</span></div>';

    const titleHtml = slide.title
      ? '<div class="xhs-body-title" style="font-size:' +
        Math.round(25 * fontScale) +
        'px">' +
        formatTitleLines(slide.title) +
        '</div>'
      : '';

    const bodyContentHtml =
      '<div class="xhs-body-copy" style="font-size:' +
      (16.5 * fontScale).toFixed(1) +
      'px">' +
      renderRichBody(slide.body, styleId) +
      '</div>';

    const tagsHtml = renderTags(slide.tags);
    const footerHtml =
      tagsHtml || (total > 1 && index < total - 1)
        ? '<div class="xhs-body-foot">' +
          (tagsHtml || '<span></span>') +
          (total > 1 && index < total - 1 ? '<span class="xhs-swipe-hint">右滑继续 →</span>' : '') +
          '</div>'
        : '';

    // Layout: Full Background with text scrim
    if (imgLayout === 'bg') {
      const overlay = imgS.overlay || 56;
      const scrimStyle =
        'background:linear-gradient(180deg, rgba(0,0,0,' +
        (overlay * 0.55) / 100 +
        ') 0%, rgba(0,0,0,' +
        Math.min(0.92, (overlay + 20) / 100) +
        ') 100%)';
      return (
        '<div class="xhs-body-fullbg">' +
        '<div class="xhs-fullbg-media">' +
        buildImageElement(slide.images[0], imgS, true) +
        '</div>' +
        '<div class="xhs-fullbg-scrim" style="' +
        scrimStyle +
        '"></div>' +
        '<div class="xhs-body-fullbg-inner">' +
        headerHtml +
        '<div class="xhs-body-text-block">' +
        titleHtml +
        bodyContentHtml +
        '</div>' +
        footerHtml +
        '</div></div>'
      );
    }

    // Layout: Pure Image Showcase Page
    if (imgLayout === 'only') {
      const caption = slide.title || slide.body;
      return (
        '<div class="xhs-body-inner xhs-layout-only">' +
        headerHtml +
        '<div class="xhs-only-media">' +
        buildImagesGrid(slide.images, imgS, styleId, false) +
        '</div>' +
        (caption
          ? '<div class="xhs-only-caption">' + formatInline(caption.split(/\r?\n/)[0]) + '</div>'
          : '') +
        footerHtml +
        '</div>'
      );
    }

    // Layout: Left Image + Right Text
    if (imgLayout === 'left') {
      const widthPct = Math.min(62, Math.max(32, imgS.sizePct || 46));
      return (
        '<div class="xhs-body-inner">' +
        headerHtml +
        '<div class="xhs-split-row">' +
        '<div class="xhs-split-media" style="width:' +
        widthPct +
        '%">' +
        buildImagesGrid(slide.images, imgS, styleId, false) +
        '</div>' +
        '<div class="xhs-split-text">' +
        titleHtml +
        bodyContentHtml +
        '</div></div>' +
        footerHtml +
        '</div>'
      );
    }

    // Layout: Top Image / Bottom Image / Styled Frame
    if (imgLayout === 'top' || imgLayout === 'bottom' || imgLayout === 'frame') {
      const heightPct = Math.min(72, Math.max(24, imgS.sizePct || 46));
      const isFrame = imgLayout === 'frame';
      const mediaBlock =
        '<div class="xhs-body-media-slot" style="height:' +
        heightPct +
        '%">' +
        buildImagesGrid(slide.images, imgS, styleId, isFrame) +
        '</div>';
      const textBlock = '<div class="xhs-body-text-block">' + titleHtml + bodyContentHtml + '</div>';

      return (
        '<div class="xhs-body-inner xhs-has-media">' +
        headerHtml +
        '<div class="xhs-body-stack">' +
        (imgLayout === 'bottom' ? textBlock + mediaBlock : mediaBlock + textBlock) +
        '</div>' +
        footerHtml +
        '</div>'
      );
    }

    // Pure text body slide
    return (
      '<div class="xhs-body-inner">' +
      headerHtml +
      '<div class="xhs-body-main">' +
      titleHtml +
      bodyContentHtml +
      '</div>' +
      footerHtml +
      '</div>'
    );
  }

  function buildPaletteInlineStyle(palette) {
    if (!palette || !palette.vars) return '';
    return Object.keys(palette.vars)
      .map(k => k + ':' + palette.vars[k])
      .join(';');
  }

  function renderBodyDecor(styleId) {
    if (styleId === 'risograph') return '<div class="xhs-grain-layer"></div>';
    if (styleId === 'bauhaus') return '<div class="xhs-grain-layer subtle"></div>';
    if (styleId === 'wabisabi') return '<div class="xhs-grain-layer"></div><div class="xhs-wabi-beam"></div>';
    if (styleId === 'braun') return '<div class="xhs-braun-screws"><i></i><i></i><i></i><i></i></div>';
    if (styleId === 'aura') return '<div class="xhs-aura-orbs"><i class="o1"></i><i class="o2"></i></div><div class="xhs-grain-layer film"></div><div class="xhs-aura-frame"></div>';
    if (styleId === 'monocle') return '<div class="xhs-grain-layer subtle"></div><div class="xhs-mono-gridlines"><i></i><i></i><i></i></div>';
    return '';
  }

  function renderSlideHTML(slide, index, total, styleId, paletteId, globalOpts) {
    const opts = Object.assign({ showPageNum: true, isExport: false }, globalOpts || {});
    const styleConfig = global.XHS_CONFIG.getStyleById(styleId);
    const palette = global.XHS_CONFIG.getPalette(styleId, paletteId);
    const isCover = slide.type === 'cover';
    const inlineVars = buildPaletteInlineStyle(palette);

    const innerHtml = isCover
      ? renderCoverSlide(slide, index, total, styleConfig, opts)
      : renderBodyDecor(styleConfig.id) + renderBodySlide(slide, index, total, styleConfig, opts);

    return (
      '<div class="xhs-canvas style-' +
      styleConfig.id +
      (isCover ? ' is-cover' : ' is-body') +
      '" style="' +
      inlineVars +
      '">' +
      innerHtml +
      '</div>'
    );
  }

  global.XHS_RENDERER = {
    renderSlideHTML
  };
})(window);
