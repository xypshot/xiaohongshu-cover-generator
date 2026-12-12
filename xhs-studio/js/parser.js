/**
 * XHS Studio - Smart Local Chinese Copy Parser
 * Auto-detects single-card vs multi-slide carousel, extracts cover hook, anchor number,
 * highlight phrases, section headings, bullets, quotes, and hashtags.
 */
(function (global) {
  'use strict';

  function uid(prefix) {
    return (prefix || 's') + '_' + Math.random().toString(36).slice(2, 9);
  }

  function createDefaultImageSettings() {
    return {
      layout: 'top', // 'top' | 'bottom' | 'left' | 'bg' | 'frame' | 'only'
      fit: 'contain', // 'contain' (完整原比例不裁切) | 'cover' (填充裁切)
      sizePct: 42, // 24..76 (% of canvas height or width)
      scale: 100, // 50..220 (%)
      posX: 50, // 0..100
      posY: 50, // 0..100
      radius: 12, // 0..28
      overlay: 52, // 15..85 (for 'bg' layout)
      gridMode: 'auto' // 'auto' | 'row' | 'col'
    };
  }

  function createSlide(overrides) {
    return Object.assign(
      {
        id: uid('slide'),
        type: 'body', // 'cover' | 'body'
        coverLayout: 'bold', // 'bold' | 'number' | 'topImage' | 'fullBg'
        badge: '',
        anchorNum: '',
        eyebrow: '',
        title: '',
        subtitle: '',
        body: '',
        footerCta: '',
        tags: [],
        fontScale: 100, // 80..135
        images: [], // [{ id, name, dataUrl, width, height }]
        imgSettings: createDefaultImageSettings()
      },
      overrides || {}
    );
  }

  function extractHashtags(text) {
    const tags = [];
    const cleanedLines = [];
    const lines = text.split(/\r?\n/);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      // Line composed primarily of hashtags (#xxx #yyy)
      if (/^(#[\u4e00-\u9fa5A-Za-z0-9_\-]+\s*)+$/.test(line)) {
        const matches = line.match(/#[\u4e00-\u9fa5A-Za-z0-9_\-]+/g) || [];
        matches.forEach(t => {
          if (tags.indexOf(t) === -1) tags.push(t);
        });
      } else {
        cleanedLines.push(lines[i]);
      }
    }
    return {
      text: cleanedLines.join('\n').trim(),
      tags: tags.slice(0, 5)
    };
  }

  function extractAnchorNumber(title) {
    const clean = title.replace(/\*\*|==/g, '');
    const m = clean.match(/(\d+(?:\.\d+)?\s*(?:个|步|条|招|件|大|种|倍|小时|分钟|天|%|x|X)?)/);
    if (m) {
      return m[1].replace(/\s+/g, '');
    }
    const cnMap = { '三': '03', '四': '04', '五': '05', '六': '06', '七': '07', '八': '08', '九': '09', '十': '10' };
    const cm = clean.match(/([三四五六七八九十])(?:个|步|条|招|件|大|种)/);
    if (cm && cnMap[cm[1]]) {
      return cm[1] + clean.charAt(cm.index + 1);
    }
    return '01';
  }

  function autoHighlightTitle(title) {
    if (!title) return '';
    if (/\*\*[^*]+\*\*|==[^=]+==/.test(title)) return title;
    // Highlight 【...】 if present
    if (/【[^】]+】/.test(title)) {
      return title.replace(/【([^】]+)】/, '**$1**');
    }
    // Highlight number + noun phrase e.g. "5个真实工作流"
    const numPhrase = title.match(/(\d+[\u4e00-\u9fa5A-Za-z]{1,6})/);
    if (numPhrase) {
      return title.replace(numPhrase[1], '**' + numPhrase[1] + '**');
    }
    // Otherwise highlight last 4-6 chars if title is long enough
    if (title.length >= 8) {
      const splitAt = Math.max(4, title.length - 5);
      return title.slice(0, splitAt) + '**' + title.slice(splitAt) + '**';
    }
    return title;
  }

  function isSectionHeader(line) {
    const t = line.trim();
    if (!t || t.length > 36) return false;
    return (
      /^#{1,3}\s+/.test(t) ||
      /^(?:第?[0-9一二三四五六七八九十]{1,2}[、.．：:）)])\s*\S/.test(t) ||
      /^(?:STEP|PART|TIP|POINT)\s*\d+/i.test(t) ||
      /^【[^】]{2,20}】$/.test(t)
    );
  }

  function cleanHeading(line) {
    return line
      .trim()
      .replace(/^#{1,3}\s+/, '')
      .replace(/^【([^】]+)】$/, '$1')
      .trim();
  }

  function splitSectionHeading(line) {
    const raw = cleanHeading(line);
    const m = raw.match(/^((?:第?[0-9一二三四五六七八九十]{1,2})|(?:STEP|PART|TIP)\s*\d+)[、.．：:）)\s]+(.+)$/i);
    if (m) {
      return {
        eyebrow: m[1].toUpperCase(),
        title: m[2].trim()
      };
    }
    return {
      eyebrow: '',
      title: raw
    };
  }

  function parseChunkToBodySlide(chunkText, bodyIndex) {
    const lines = chunkText
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean);

    if (!lines.length) return null;

    let eyebrow = 'PART ' + String(bodyIndex).padStart(2, '0');
    let title = '';
    let bodyLines = lines;

    if (isSectionHeader(lines[0])) {
      const h = splitSectionHeading(lines[0]);
      if (h.eyebrow) {
        eyebrow = /^\d+$/.test(h.eyebrow)
          ? 'POINT ' + h.eyebrow.padStart(2, '0')
          : h.eyebrow;
      }
      title = h.title;
      bodyLines = lines.slice(1);
    } else if (lines.length >= 2 && lines[0].length <= 24 && !/^[-•✅❌>]/.test(lines[0])) {
      title = lines[0];
      bodyLines = lines.slice(1);
    }

    return createSlide({
      type: 'body',
      eyebrow: eyebrow,
      title: title,
      body: bodyLines.join('\n')
    });
  }

  function splitByBudget(blocks, maxCharsPerSlide) {
    const chunks = [];
    let current = [];
    let count = 0;

    blocks.forEach(block => {
      const len = block.length;
      const startsNewHeading = isSectionHeader(block.split(/\r?\n/)[0]);

      if (current.length > 0 && (startsNewHeading || count + len > maxCharsPerSlide)) {
        chunks.push(current.join('\n\n'));
        current = [block];
        count = len;
      } else {
        current.push(block);
        count += len;
      }
    });

    if (current.length > 0) {
      chunks.push(current.join('\n\n'));
    }
    return chunks;
  }

  /**
   * Main entry: parse raw Xiaohongshu copy into slides.
   * Preserves existing images per slide index when `existingSlides` is provided.
   */
  function parseCopyToSlides(rawText, styleConfig, existingSlides) {
    const input = (rawText || '').trim();
    const defaultBadge = (styleConfig && styleConfig.defaultBadge) || '🔥 亲测有效';
    const defaultFooterCta = (styleConfig && styleConfig.defaultFooterCta) || '右滑收藏 →';

    if (!input) {
      return [
        createSlide({
          type: 'cover',
          coverLayout: 'bold',
          badge: defaultBadge,
          anchorNum: '01',
          title: '输入你的**小红书文案**',
          subtitle: '长文自动拆成封面 + 多页干货，短句自动生成爆款单图',
          footerCta: defaultFooterCta,
          tags: ['#小红书封面', '#效率工具']
        })
      ];
    }

    const { text, tags } = extractHashtags(input);
    const hasManualSplit = /\n\s*---+\s*\n/.test(text);

    // Explicit manual pagination with ---
    if (hasManualSplit) {
      const parts = text
        .split(/\n\s*---+\s*\n/)
        .map(p => p.trim())
        .filter(Boolean);

      const slides = parts.map((part, idx) => {
        if (idx === 0) {
          const lines = part.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
          const rawTitle = cleanHeading(lines[0] || '');
          const subtitle = lines.slice(1).join('\n');
          return createSlide({
            type: 'cover',
            coverLayout: 'bold',
            badge: defaultBadge,
            anchorNum: extractAnchorNumber(rawTitle),
            title: autoHighlightTitle(rawTitle),
            subtitle: subtitle,
            footerCta: parts.length > 1 ? defaultFooterCta : '',
            tags: tags
          });
        }
        return parseChunkToBodySlide(part, idx);
      }).filter(Boolean);

      return mergeExistingImages(slides, existingSlides);
    }

    // Automatic mode
    const paragraphs = text
      .split(/\n\s*\n+/)
      .map(p => p.trim())
      .filter(Boolean);

    // Check if single-card short copy
    const totalLength = text.replace(/\s+/g, '').length;
    const hasMultipleHeadings = paragraphs.filter(p => isSectionHeader(p.split(/\r?\n/)[0])).length >= 2;

    if (totalLength <= 95 && paragraphs.length <= 2 && !hasMultipleHeadings) {
      const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      const rawTitle = cleanHeading(lines[0] || text);
      const subtitle = lines.slice(1).join('\n');
      const single = [
        createSlide({
          type: 'cover',
          coverLayout: 'bold',
          badge: defaultBadge,
          anchorNum: extractAnchorNumber(rawTitle),
          title: autoHighlightTitle(rawTitle),
          subtitle: subtitle,
          footerCta: '',
          tags: tags
        })
      ];
      return mergeExistingImages(single, existingSlides);
    }

    // Multi-page carousel
    const firstParaLines = paragraphs[0].split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const rawCoverTitle = cleanHeading(firstParaLines[0] || '');
    const coverSubtitle = firstParaLines.slice(1).join('\n');

    const coverSlide = createSlide({
      type: 'cover',
      coverLayout: 'bold',
      badge: defaultBadge,
      anchorNum: extractAnchorNumber(rawCoverTitle),
      title: autoHighlightTitle(rawCoverTitle),
      subtitle: coverSubtitle,
      footerCta: defaultFooterCta,
      tags: tags
    });

    const restParagraphs = paragraphs.slice(1);
    const chunks = splitByBudget(restParagraphs, 170);

    // Limit extreme splits while staying generous (up to 12 pages)
    const bodySlides = chunks
      .slice(0, 11)
      .map((chunk, i) => {
        const s = parseChunkToBodySlide(chunk, i + 1);
        if (s && i === chunks.length - 1 && tags.length) {
          s.tags = tags;
        }
        return s;
      })
      .filter(Boolean);

    const result = [coverSlide].concat(bodySlides);
    return mergeExistingImages(result, existingSlides);
  }

  function mergeExistingImages(newSlides, existingSlides) {
    if (!Array.isArray(existingSlides) || !existingSlides.length) return newSlides;
    return newSlides.map((slide, idx) => {
      const prev = existingSlides[idx];
      if (prev && Array.isArray(prev.images) && prev.images.length) {
        slide.images = prev.images;
        slide.imgSettings = Object.assign(createDefaultImageSettings(), prev.imgSettings || {});
        if (slide.type === 'cover' && prev.coverLayout) {
          slide.coverLayout = prev.coverLayout;
        }
      }
      return slide;
    });
  }

  global.XHS_PARSER = {
    uid,
    createDefaultImageSettings,
    createSlide,
    parseCopyToSlides,
    extractAnchorNumber
  };
})(window);
