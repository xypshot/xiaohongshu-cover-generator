/**
 * XHS Studio - 8 Curated Xiaohongshu Styles & 24 Palettes
 * Classic script (file:// compatible, zero ESM CORS issues)
 */
(function (global) {
  'use strict';

  const CATEGORIES = [
    { id: 'all', label: '全部' },
    { id: 'atelier', label: '✦ 设计师高定' },
    { id: 'ai', label: '🤖 AI博主' },
    { id: 'sport', label: '🏃 运动博主' },
    { id: 'arch', label: '🏛️ 建筑设计' },
    { id: 'general', label: '通用爆款' }
  ];

  const STYLES = [
    {
      id: 'memo',
      categories: ['general'],
      name: '苹果备忘录',
      shortName: '备忘录',
      tagline: '原生感最强 · 干货通吃',
      frameLabel: '备忘录贴图框',
      defaultBadge: '🔥 亲测有效',
      defaultFooterCta: '附实操清单 · 右滑收藏 →',
      swatch: ['#fffdf7', '#fde047', '#1c1917'],
      palettes: [
        {
          id: 'warm',
          name: '经典暖黄',
          dot: '#f59e0b',
          vars: {
            '--c-bg': '#fffdf7',
            '--c-surface': '#f6f2e7',
            '--c-text': '#18181b',
            '--c-muted': '#57534e',
            '--c-accent': '#d97706',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#fde047',
            '--c-highlight-fg': '#111111',
            '--c-badge-bg': '#ef4444',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#ebe4d3',
            '--c-cta-bg': '#1c1917',
            '--c-cta-fg': '#fde047'
          }
        },
        {
          id: 'mint',
          name: '清透薄荷',
          dot: '#10b981',
          vars: {
            '--c-bg': '#f9fdfb',
            '--c-surface': '#edf7f2',
            '--c-text': '#14241e',
            '--c-muted': '#4b6358',
            '--c-accent': '#059669',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#a7f3d0',
            '--c-highlight-fg': '#064e3b',
            '--c-badge-bg': '#059669',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#d7ece2',
            '--c-cta-bg': '#064e3b',
            '--c-cta-fg': '#a7f3d0'
          }
        },
        {
          id: 'coral',
          name: '元气珊瑚',
          dot: '#f43f5e',
          vars: {
            '--c-bg': '#fffaf9',
            '--c-surface': '#fdf0ed',
            '--c-text': '#1f1616',
            '--c-muted': '#6b5350',
            '--c-accent': '#e11d48',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#fecdd3',
            '--c-highlight-fg': '#881337',
            '--c-badge-bg': '#e11d48',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#f5dcd8',
            '--c-cta-bg': '#1f1616',
            '--c-cta-fg': '#fda4af'
          }
        }
      ]
    },
    {
      id: 'editorial',
      categories: ['general', 'arch'],
      name: '现代杂志画报',
      shortName: '杂志画报',
      tagline: '大刊高级感 · 深度观点',
      frameLabel: '画册留白相框',
      defaultBadge: 'SPECIAL ISSUE',
      defaultFooterCta: '阅读全文 →',
      swatch: ['#f5f0e6', '#b91c1c', '#111111'],
      palettes: [
        {
          id: 'crimson',
          name: '朱砂米纸',
          dot: '#b91c1c',
          vars: {
            '--c-bg': '#f5f0e6',
            '--c-surface': '#ebe3d3',
            '--c-text': '#111111',
            '--c-muted': '#4b4843',
            '--c-accent': '#b91c1c',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#b91c1c',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#b91c1c',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#18181b',
            '--c-cta-bg': '#111111',
            '--c-cta-fg': '#f5f0e6'
          }
        },
        {
          id: 'forest',
          name: '墨绿书刊',
          dot: '#14532d',
          vars: {
            '--c-bg': '#f3f2ec',
            '--c-surface': '#e4e5dc',
            '--c-text': '#132018',
            '--c-muted': '#46544b',
            '--c-accent': '#166534',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#166534',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#166534',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#132018',
            '--c-cta-bg': '#132018',
            '--c-cta-fg': '#f3f2ec'
          }
        },
        {
          id: 'noir',
          name: '黑金特刊',
          dot: '#d4af37',
          vars: {
            '--c-bg': '#121212',
            '--c-surface': '#1e1e1e',
            '--c-text': '#f5f2eb',
            '--c-muted': '#a8a29e',
            '--c-accent': '#e5b94c',
            '--c-accent-fg': '#121212',
            '--c-highlight': '#e5b94c',
            '--c-highlight-fg': '#121212',
            '--c-badge-bg': '#e5b94c',
            '--c-badge-fg': '#121212',
            '--c-border': '#3f3b32',
            '--c-cta-bg': '#e5b94c',
            '--c-cta-fg': '#121212'
          }
        }
      ]
    },
    {
      id: 'bento',
      categories: ['general', 'ai'],
      name: '暗黑 Bento 科技',
      shortName: 'Bento科技',
      tagline: 'AI / 效率 / 数码神器',
      frameLabel: 'macOS 极客窗口',
      defaultBadge: '⚡ 效率核武器',
      defaultFooterCta: '实操全拆解 · 右滑抄作业 →',
      swatch: ['#060913', '#34d399', '#38bdf8'],
      palettes: [
        {
          id: 'cyber',
          name: '极光青绿',
          dot: '#34d399',
          vars: {
            '--c-bg': '#060913',
            '--c-surface': 'rgba(255,255,255,0.06)',
            '--c-text': '#f8fafc',
            '--c-muted': '#94a3b8',
            '--c-accent': '#34d399',
            '--c-accent-fg': '#022c22',
            '--c-accent2': '#38bdf8',
            '--c-highlight': '#34d399',
            '--c-highlight-fg': '#022c22',
            '--c-badge-bg': '#10b981',
            '--c-badge-fg': '#022c22',
            '--c-border': 'rgba(148,163,184,0.22)',
            '--c-cta-bg': 'rgba(52,211,153,0.16)',
            '--c-cta-fg': '#6ee7b7'
          }
        },
        {
          id: 'amber',
          name: '黑金暖橙',
          dot: '#fb923c',
          vars: {
            '--c-bg': '#0c0a09',
            '--c-surface': 'rgba(255,255,255,0.06)',
            '--c-text': '#fafaf9',
            '--c-muted': '#a8a29e',
            '--c-accent': '#fb923c',
            '--c-accent-fg': '#1c1917',
            '--c-accent2': '#facc15',
            '--c-highlight': '#fb923c',
            '--c-highlight-fg': '#1c1917',
            '--c-badge-bg': '#f97316',
            '--c-badge-fg': '#ffffff',
            '--c-border': 'rgba(251,146,60,0.28)',
            '--c-cta-bg': 'rgba(251,146,60,0.18)',
            '--c-cta-fg': '#fdba74'
          }
        },
        {
          id: 'electric',
          name: '深空电光蓝',
          dot: '#60a5fa',
          vars: {
            '--c-bg': '#070b18',
            '--c-surface': 'rgba(255,255,255,0.06)',
            '--c-text': '#f1f5f9',
            '--c-muted': '#94a3b8',
            '--c-accent': '#38bdf8',
            '--c-accent-fg': '#082f49',
            '--c-accent2': '#a78bfa',
            '--c-highlight': '#38bdf8',
            '--c-highlight-fg': '#082f49',
            '--c-badge-bg': '#3b82f6',
            '--c-badge-fg': '#ffffff',
            '--c-border': 'rgba(96,165,250,0.28)',
            '--c-cta-bg': 'rgba(56,189,248,0.18)',
            '--c-cta-fg': '#7dd3fc'
          }
        }
      ]
    },
    {
      id: 'cream',
      categories: ['general'],
      name: '法式奶油手账',
      shortName: '奶油手账',
      tagline: '温柔吸睛 · 生活好物',
      frameLabel: '拍立得相框',
      defaultBadge: '✨ 吐血整理',
      defaultFooterCta: '零门槛 · 建议先收藏慢慢看 →',
      swatch: ['#f6e6d0', '#d9532f', '#fffaf2'],
      palettes: [
        {
          id: 'persimmon',
          name: '焦糖柿红',
          dot: '#d9532f',
          vars: {
            '--c-bg': '#f6e6d0',
            '--c-surface': '#fffaf2',
            '--c-text': '#2d1b0e',
            '--c-muted': '#7a5a43',
            '--c-accent': '#d9532f',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#f97316',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#d9532f',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#e2c2a0',
            '--c-cta-bg': '#fde6c8',
            '--c-cta-fg': '#7c2d12'
          }
        },
        {
          id: 'sage',
          name: '抹茶鼠尾草',
          dot: '#4d7c5b',
          vars: {
            '--c-bg': '#eef2ea',
            '--c-surface': '#fbfcf9',
            '--c-text': '#1f2e24',
            '--c-muted': '#586d5f',
            '--c-accent': '#3f7d58',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#3f7d58',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#d97706',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#cedbc9',
            '--c-cta-bg': '#dce9dc',
            '--c-cta-fg': '#1f472e'
          }
        },
        {
          id: 'berry',
          name: '草莓奶霜',
          dot: '#db2777',
          vars: {
            '--c-bg': '#fceef3',
            '--c-surface': '#fffafb',
            '--c-text': '#331524',
            '--c-muted': '#7c4d63',
            '--c-accent': '#db2777',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#ec4899',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#db2777',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#f4c8d9',
            '--c-cta-bg': '#fbd8e6',
            '--c-cta-fg': '#831843'
          }
        }
      ]
    },
    {
      id: 'bold',
      categories: ['general', 'sport'],
      name: '爆款大字报',
      shortName: '爆款大字',
      tagline: '高对比冲击 · 避坑盘点',
      frameLabel: '高对比粗黑框',
      defaultBadge: '别再踩坑!',
      defaultFooterCta: '👇 左滑抄作业 · 先藏再看 ★',
      swatch: ['#facc15', '#09090b', '#dc2626'],
      palettes: [
        {
          id: 'yellow',
          name: '黑黄警示',
          dot: '#facc15',
          vars: {
            '--c-bg': '#facc15',
            '--c-body-bg': '#ffffff',
            '--c-surface': '#ffffff',
            '--c-text': '#09090b',
            '--c-muted': '#3f3f46',
            '--c-accent': '#dc2626',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#09090b',
            '--c-highlight-fg': '#facc15',
            '--c-badge-bg': '#dc2626',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#09090b',
            '--c-cta-bg': '#09090b',
            '--c-cta-fg': '#facc15'
          }
        },
        {
          id: 'xhsred',
          name: '小红书爆红',
          dot: '#ff2442',
          vars: {
            '--c-bg': '#ff2442',
            '--c-body-bg': '#ffffff',
            '--c-surface': '#ffffff',
            '--c-text': '#ffffff',
            '--c-body-text': '#111111',
            '--c-muted': '#3f3f46',
            '--c-accent': '#ff2442',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#fde047',
            '--c-highlight-fg': '#111111',
            '--c-badge-bg': '#111111',
            '--c-badge-fg': '#fde047',
            '--c-border': '#111111',
            '--c-cta-bg': '#111111',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'klein',
          name: '克莱因蓝白',
          dot: '#1d4ed8',
          vars: {
            '--c-bg': '#1d4ed8',
            '--c-body-bg': '#f8fafc',
            '--c-surface': '#ffffff',
            '--c-text': '#ffffff',
            '--c-body-text': '#0f172a',
            '--c-muted': '#475569',
            '--c-accent': '#1d4ed8',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#facc15',
            '--c-highlight-fg': '#09090b',
            '--c-badge-bg': '#facc15',
            '--c-badge-fg': '#09090b',
            '--c-border': '#0f172a',
            '--c-cta-bg': '#0f172a',
            '--c-cta-fg': '#facc15'
          }
        }
      ]
    },
    {
      id: 'vintage',
      categories: ['general'],
      name: '复古纸媒书摘',
      shortName: '复古书摘',
      tagline: '文艺质感 · 胶片金句',
      frameLabel: '复古胶片底片框',
      defaultBadge: '精选特辑',
      defaultFooterCta: '建议收藏细读',
      swatch: ['#efe5d1', '#9e2a2b', '#291f18'],
      palettes: [
        {
          id: 'vermilion',
          name: '古纸朱印',
          dot: '#9e2a2b',
          vars: {
            '--c-bg': '#efe5d1',
            '--c-surface': '#f7f1e3',
            '--c-text': '#1f1610',
            '--c-muted': '#5c4738',
            '--c-accent': '#9e2a2b',
            '--c-accent-fg': '#fefae0',
            '--c-highlight': '#9e2a2b',
            '--c-highlight-fg': '#fefae0',
            '--c-badge-bg': '#9e2a2b',
            '--c-badge-fg': '#fefae0',
            '--c-border': '#291f18',
            '--c-cta-bg': '#291f18',
            '--c-cta-fg': '#efe5d1'
          }
        },
        {
          id: 'indigo',
          name: '靛青旧报',
          dot: '#1e3a5f',
          vars: {
            '--c-bg': '#ede9de',
            '--c-surface': '#f6f3eb',
            '--c-text': '#182433',
            '--c-muted': '#516072',
            '--c-accent': '#1e3a5f',
            '--c-accent-fg': '#f8fafc',
            '--c-highlight': '#1e3a5f',
            '--c-highlight-fg': '#f8fafc',
            '--c-badge-bg': '#1e3a5f',
            '--c-badge-fg': '#f8fafc',
            '--c-border': '#1e3a5f',
            '--c-cta-bg': '#1e3a5f',
            '--c-cta-fg': '#ede9de'
          }
        },
        {
          id: 'olive',
          name: '茶褐森系',
          dot: '#5c5328',
          vars: {
            '--c-bg': '#ece7d5',
            '--c-surface': '#f5f2e6',
            '--c-text': '#272518',
            '--c-muted': '#5f5b44',
            '--c-accent': '#6b5b1e',
            '--c-accent-fg': '#fefce8',
            '--c-highlight': '#6b5b1e',
            '--c-highlight-fg': '#fefce8',
            '--c-badge-bg': '#6b5b1e',
            '--c-badge-fg': '#fefce8',
            '--c-border': '#3c3823',
            '--c-cta-bg': '#3c3823',
            '--c-cta-fg': '#ece7d5'
          }
        }
      ]
    },
    {
      id: 'notebook',
      categories: ['general'],
      name: '格子便签撕纸',
      shortName: '格子便签',
      tagline: '保姆级教程 · 学霸笔记',
      frameLabel: '胶带贴图相框',
      defaultBadge: '📌 保姆级教程',
      defaultFooterCta: '划好重点 · 右滑看步骤 →',
      swatch: ['#fefce8', '#ea580c', '#2563eb'],
      palettes: [
        {
          id: 'sunny',
          name: '活力橙蓝',
          dot: '#ea580c',
          vars: {
            '--c-bg': '#fefce8',
            '--c-surface': '#ffffff',
            '--c-text': '#18181b',
            '--c-muted': '#52525b',
            '--c-accent': '#ea580c',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#fde047',
            '--c-highlight-fg': '#18181b',
            '--c-badge-bg': '#2563eb',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#18181b',
            '--c-tape': 'rgba(249,115,22,0.82)',
            '--c-cta-bg': '#ea580c',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'sky',
          name: '清爽蓝格',
          dot: '#0284c7',
          vars: {
            '--c-bg': '#f0f9ff',
            '--c-surface': '#ffffff',
            '--c-text': '#0f172a',
            '--c-muted': '#475569',
            '--c-accent': '#0284c7',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#bae6fd',
            '--c-highlight-fg': '#0c4a6e',
            '--c-badge-bg': '#0284c7',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#0f172a',
            '--c-tape': 'rgba(56,189,248,0.82)',
            '--c-cta-bg': '#0f172a',
            '--c-cta-fg': '#7dd3fc'
          }
        },
        {
          id: 'peach',
          name: '蜜桃粉格',
          dot: '#e11d48',
          vars: {
            '--c-bg': '#fff5f7',
            '--c-surface': '#ffffff',
            '--c-text': '#27131a',
            '--c-muted': '#644450',
            '--c-accent': '#e11d48',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#fecdd3',
            '--c-highlight-fg': '#881337',
            '--c-badge-bg': '#e11d48',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#27131a',
            '--c-tape': 'rgba(251,113,133,0.8)',
            '--c-cta-bg': '#27131a',
            '--c-cta-fg': '#fda4af'
          }
        }
      ]
    },
    {
      id: 'swiss',
      categories: ['general', 'arch'],
      name: '极简白卡瑞士',
      shortName: '极简瑞士',
      tagline: '专业商业 · 高密度干货',
      frameLabel: '极简锐利图框',
      defaultBadge: 'PRO GUIDE',
      defaultFooterCta: '建议收藏复盘 · SWIPE →',
      swatch: ['#ffffff', '#ef4444', '#09090b'],
      palettes: [
        {
          id: 'red',
          name: '经典红黑',
          dot: '#ef4444',
          vars: {
            '--c-bg': '#ffffff',
            '--c-surface': '#f7f7f7',
            '--c-text': '#09090b',
            '--c-muted': '#525252',
            '--c-accent': '#ef4444',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#ef4444',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#ef4444',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#09090b',
            '--c-cta-bg': '#09090b',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'cobalt',
          name: '国际蓝黑',
          dot: '#2563eb',
          vars: {
            '--c-bg': '#ffffff',
            '--c-surface': '#f4f7fb',
            '--c-text': '#09090b',
            '--c-muted': '#475569',
            '--c-accent': '#2563eb',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#2563eb',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#2563eb',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#09090b',
            '--c-cta-bg': '#09090b',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'emerald',
          name: '商业深绿',
          dot: '#059669',
          vars: {
            '--c-bg': '#ffffff',
            '--c-surface': '#f3faf6',
            '--c-text': '#09090b',
            '--c-muted': '#4b5563',
            '--c-accent': '#059669',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#059669',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#059669',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#09090b',
            '--c-cta-bg': '#09090b',
            '--c-cta-fg': '#ffffff'
          }
        }
      ]
    },
    // ==================== AI 博主专属风格 ====================
    {
      id: 'terminal',
      categories: ['ai'],
      name: 'AI 终端极客',
      shortName: '终端极客',
      tagline: 'AI博主 · Prompt/Agent/实测',
      frameLabel: '终端控制台窗框',
      defaultBadge: 'PROMPT LAB',
      defaultFooterCta: '$ cat next_page.md →',
      swatch: ['#0a0f14', '#22c55e', '#38bdf8'],
      palettes: [
        {
          id: 'matrix',
          name: '黑客翠绿',
          dot: '#22c55e',
          vars: {
            '--c-bg': '#090d11',
            '--c-surface': '#111820',
            '--c-text': '#e2f1e8',
            '--c-muted': '#7c9689',
            '--c-accent': '#22c55e',
            '--c-accent-fg': '#04120a',
            '--c-accent2': '#38bdf8',
            '--c-highlight': '#22c55e',
            '--c-highlight-fg': '#04120a',
            '--c-badge-bg': 'rgba(34,197,94,0.18)',
            '--c-badge-fg': '#4ade80',
            '--c-border': 'rgba(74,222,128,0.28)',
            '--c-cta-bg': '#111820',
            '--c-cta-fg': '#4ade80'
          }
        },
        {
          id: 'amber',
          name: '琥珀终端',
          dot: '#f59e0b',
          vars: {
            '--c-bg': '#0e0c0a',
            '--c-surface': '#191512',
            '--c-text': '#f5efe6',
            '--c-muted': '#a3917e',
            '--c-accent': '#f59e0b',
            '--c-accent-fg': '#1a1207',
            '--c-accent2': '#fb7185',
            '--c-highlight': '#f59e0b',
            '--c-highlight-fg': '#1a1207',
            '--c-badge-bg': 'rgba(245,158,11,0.18)',
            '--c-badge-fg': '#fbbf24',
            '--c-border': 'rgba(251,191,36,0.28)',
            '--c-cta-bg': '#191512',
            '--c-cta-fg': '#fbbf24'
          }
        },
        {
          id: 'violet',
          name: '神经紫光',
          dot: '#a855f7',
          vars: {
            '--c-bg': '#0b0914',
            '--c-surface': '#151226',
            '--c-text': '#f1eeff',
            '--c-muted': '#968db8',
            '--c-accent': '#c084fc',
            '--c-accent-fg': '#120721',
            '--c-accent2': '#22d3ee',
            '--c-highlight': '#c084fc',
            '--c-highlight-fg': '#120721',
            '--c-badge-bg': 'rgba(192,132,252,0.2)',
            '--c-badge-fg': '#d8b4fe',
            '--c-border': 'rgba(192,132,252,0.3)',
            '--c-cta-bg': '#151226',
            '--c-cta-fg': '#d8b4fe'
          }
        }
      ]
    },
    {
      id: 'ailab',
      categories: ['ai'],
      name: 'AI 实验室白卡',
      shortName: 'AI实验室',
      tagline: 'AI博主 · 浅色科普/工具安利',
      frameLabel: '科技产品展示框',
      defaultBadge: '🤖 AI 实测报告',
      defaultFooterCta: '附实操拆解 · 右滑抄作业 →',
      swatch: ['#f4f7fc', '#2563eb', '#0f172a'],
      palettes: [
        {
          id: 'azure',
          name: '电光科研蓝',
          dot: '#2563eb',
          vars: {
            '--c-bg': '#f4f7fc',
            '--c-surface': '#ffffff',
            '--c-text': '#0f172a',
            '--c-muted': '#475569',
            '--c-accent': '#2563eb',
            '--c-accent-fg': '#ffffff',
            '--c-accent2': '#06b6d4',
            '--c-highlight': '#dbeafe',
            '--c-highlight-fg': '#1d4ed8',
            '--c-badge-bg': '#2563eb',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#cbd5e1',
            '--c-cta-bg': '#0f172a',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'indigo',
          name: '大模型紫白',
          dot: '#6366f1',
          vars: {
            '--c-bg': '#f6f5ff',
            '--c-surface': '#ffffff',
            '--c-text': '#141129',
            '--c-muted': '#555078',
            '--c-accent': '#6366f1',
            '--c-accent-fg': '#ffffff',
            '--c-accent2': '#ec4899',
            '--c-highlight': '#e0e7ff',
            '--c-highlight-fg': '#4338ca',
            '--c-badge-bg': '#4f46e5',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#d8d5f2',
            '--c-cta-bg': '#1e1b4b',
            '--c-cta-fg': '#e0e7ff'
          }
        },
        {
          id: 'teal',
          name: '智能青白',
          dot: '#0d9488',
          vars: {
            '--c-bg': '#f2fbfa',
            '--c-surface': '#ffffff',
            '--c-text': '#0d2322',
            '--c-muted': '#466361',
            '--c-accent': '#0d9488',
            '--c-accent-fg': '#ffffff',
            '--c-accent2': '#2563eb',
            '--c-highlight': '#ccfbf1',
            '--c-highlight-fg': '#0f766e',
            '--c-badge-bg': '#0d9488',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#bfe3df',
            '--c-cta-bg': '#115e59',
            '--c-cta-fg': '#ffffff'
          }
        }
      ]
    },
    // ==================== 运动博主专属风格 ====================
    {
      id: 'sport',
      categories: ['sport'],
      name: '燃脂动感能量',
      shortName: '燃脂动感',
      tagline: '运动博主 · 跑步/健身/打卡',
      frameLabel: '竞速动感斜切框',
      defaultBadge: '🔥 燃脂跟练',
      defaultFooterCta: '练完打卡 · 滑动看动作分解 →',
      swatch: ['#111315', '#bef264', '#f97316'],
      palettes: [
        {
          id: 'volt',
          name: '竞速柠绿',
          dot: '#bef264',
          vars: {
            '--c-bg': '#101214',
            '--c-surface': '#1b1f23',
            '--c-text': '#ffffff',
            '--c-muted': '#a1a8b0',
            '--c-accent': '#bef264',
            '--c-accent-fg': '#0a0d06',
            '--c-accent2': '#22c55e',
            '--c-highlight': '#bef264',
            '--c-highlight-fg': '#0a0d06',
            '--c-badge-bg': '#bef264',
            '--c-badge-fg': '#0a0d06',
            '--c-border': 'rgba(190,242,100,0.34)',
            '--c-cta-bg': '#bef264',
            '--c-cta-fg': '#0a0d06'
          }
        },
        {
          id: 'flame',
          name: '烈焰燃橙',
          dot: '#ff5500',
          vars: {
            '--c-bg': '#131110',
            '--c-surface': '#211c1a',
            '--c-text': '#ffffff',
            '--c-muted': '#b5a8a1',
            '--c-accent': '#ff5500',
            '--c-accent-fg': '#ffffff',
            '--c-accent2': '#facc15',
            '--c-highlight': '#ff5500',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#ff5500',
            '--c-badge-fg': '#ffffff',
            '--c-border': 'rgba(255,85,0,0.4)',
            '--c-cta-bg': '#ff5500',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'track',
          name: '赛道白红',
          dot: '#ef4444',
          vars: {
            '--c-bg': '#f7f7f5',
            '--c-surface': '#ffffff',
            '--c-text': '#111111',
            '--c-muted': '#52525b',
            '--c-accent': '#e11d48',
            '--c-accent-fg': '#ffffff',
            '--c-accent2': '#111111',
            '--c-highlight': '#e11d48',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#111111',
            '--c-badge-fg': '#bef264',
            '--c-border': '#111111',
            '--c-cta-bg': '#111111',
            '--c-cta-fg': '#ffffff'
          }
        }
      ]
    },
    {
      id: 'outdoor',
      categories: ['sport'],
      name: '山系机能户外',
      shortName: '山系机能',
      tagline: '运动博主 · 越野/徒步/装备',
      frameLabel: '户外装备铭牌框',
      defaultBadge: '⛰ TRAIL LOG',
      defaultFooterCta: '路线与装备清单 · 右滑查看 →',
      swatch: ['#ebe6dc', '#365314', '#ea580c'],
      palettes: [
        {
          id: 'sand',
          name: '旷野沙绿',
          dot: '#4d7c0f',
          vars: {
            '--c-bg': '#ece7dc',
            '--c-surface': '#f6f3ec',
            '--c-text': '#1c2419',
            '--c-muted': '#596353',
            '--c-accent': '#3f6212',
            '--c-accent-fg': '#f7fee7',
            '--c-accent2': '#ea580c',
            '--c-highlight': '#d9f99d',
            '--c-highlight-fg': '#1a2e05',
            '--c-badge-bg': '#ea580c',
            '--c-badge-fg': '#ffffff',
            '--c-border': '#3f6212',
            '--c-cta-bg': '#1c2419',
            '--c-cta-fg': '#d9f99d'
          }
        },
        {
          id: 'alpine',
          name: '深松岩黑',
          dot: '#14532d',
          vars: {
            '--c-bg': '#161c17',
            '--c-surface': '#202922',
            '--c-text': '#edf2ea',
            '--c-muted': '#96a898',
            '--c-accent': '#f97316',
            '--c-accent-fg': '#ffffff',
            '--c-accent2': '#84cc16',
            '--c-highlight': '#f97316',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#f97316',
            '--c-badge-fg': '#ffffff',
            '--c-border': 'rgba(237,242,234,0.22)',
            '--c-cta-bg': '#f97316',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'clay',
          name: '赤陶岩灰',
          dot: '#c2410c',
          vars: {
            '--c-bg': '#f2ede6',
            '--c-surface': '#fbf8f3',
            '--c-text': '#26211d',
            '--c-muted': '#6b5e55',
            '--c-accent': '#c2410c',
            '--c-accent-fg': '#ffffff',
            '--c-accent2': '#334155',
            '--c-highlight': '#fed7aa',
            '--c-highlight-fg': '#7c2d12',
            '--c-badge-bg': '#26211d',
            '--c-badge-fg': '#fed7aa',
            '--c-border': '#9a8c80',
            '--c-cta-bg': '#c2410c',
            '--c-cta-fg': '#ffffff'
          }
        }
      ]
    },
    // ==================== 建筑设计博主专属风格 ====================
    {
      id: 'blueprint',
      categories: ['arch'],
      name: '建筑蓝图 CAD',
      shortName: '建筑蓝图',
      tagline: '建筑博主 · 平面/分析/干货',
      frameLabel: 'CAD 图签标注框',
      defaultBadge: 'ARCH DRAWING',
      defaultFooterCta: 'SCALE 1:100 · 右滑看详图 →',
      swatch: ['#0f2d52', '#38bdf8', '#ffffff'],
      palettes: [
        {
          id: 'prussian',
          name: '普鲁士蓝图',
          dot: '#1d4ed8',
          vars: {
            '--c-bg': '#0d2b52',
            '--c-surface': 'rgba(255,255,255,0.07)',
            '--c-text': '#f0f7ff',
            '--c-muted': '#9ec5eb',
            '--c-accent': '#facc15',
            '--c-accent-fg': '#0d2b52',
            '--c-highlight': '#facc15',
            '--c-highlight-fg': '#0d2b52',
            '--c-badge-bg': '#f0f7ff',
            '--c-badge-fg': '#0d2b52',
            '--c-border': 'rgba(191,219,254,0.45)',
            '--c-grid-line': 'rgba(191,219,254,0.13)',
            '--c-cta-bg': 'rgba(240,247,255,0.14)',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'cad',
          name: '深黑 CAD 制图',
          dot: '#06b6d4',
          vars: {
            '--c-bg': '#14171a',
            '--c-surface': 'rgba(255,255,255,0.05)',
            '--c-text': '#f4f6f8',
            '--c-muted': '#8f9ba8',
            '--c-accent': '#22d3ee',
            '--c-accent-fg': '#082f49',
            '--c-highlight': '#22d3ee',
            '--c-highlight-fg': '#082f49',
            '--c-badge-bg': '#22d3ee',
            '--c-badge-fg': '#082f49',
            '--c-border': 'rgba(34,211,238,0.42)',
            '--c-grid-line': 'rgba(148,163,184,0.12)',
            '--c-cta-bg': 'rgba(34,211,238,0.14)',
            '--c-cta-fg': '#67e8f9'
          }
        },
        {
          id: 'tracing',
          name: '硫酸纸描图',
          dot: '#78716c',
          vars: {
            '--c-bg': '#f6f4ef',
            '--c-surface': '#ffffff',
            '--c-text': '#1c1917',
            '--c-muted': '#57534e',
            '--c-accent': '#dc2626',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#fee2e2',
            '--c-highlight-fg': '#991b1b',
            '--c-badge-bg': '#1c1917',
            '--c-badge-fg': '#ffffff',
            '--c-border': 'rgba(28,25,23,0.45)',
            '--c-grid-line': 'rgba(28,25,23,0.08)',
            '--c-cta-bg': '#1c1917',
            '--c-cta-fg': '#f6f4ef'
          }
        }
      ]
    },
    {
      id: 'concrete',
      categories: ['arch'],
      name: '清水画册空间',
      shortName: '清水画册',
      tagline: '建筑博主 · 摄影/空间/案例',
      frameLabel: '展厅无边画册框',
      defaultBadge: 'SPATIAL STUDY',
      defaultFooterCta: 'ARCHIVE · 向右翻阅空间详析 →',
      swatch: ['#d6d3cd', '#1c1917', '#b45309'],
      palettes: [
        {
          id: 'ando',
          name: '清水混凝土',
          dot: '#a8a29e',
          vars: {
            '--c-bg': '#dcd9d2',
            '--c-surface': '#e7e4de',
            '--c-text': '#171717',
            '--c-muted': '#52504c',
            '--c-accent': '#171717',
            '--c-accent-fg': '#f5f5f4',
            '--c-highlight': '#171717',
            '--c-highlight-fg': '#f5f5f4',
            '--c-badge-bg': '#171717',
            '--c-badge-fg': '#f5f5f4',
            '--c-border': 'rgba(23,23,23,0.28)',
            '--c-cta-bg': '#171717',
            '--c-cta-fg': '#e7e4de'
          }
        },
        {
          id: 'travertine',
          name: '洞石暖白',
          dot: '#c2a687',
          vars: {
            '--c-bg': '#f3efe8',
            '--c-surface': '#faf7f2',
            '--c-text': '#241e18',
            '--c-muted': '#6b5e52',
            '--c-accent': '#9a5b32',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#9a5b32',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#9a5b32',
            '--c-badge-fg': '#ffffff',
            '--c-border': 'rgba(107,94,82,0.32)',
            '--c-cta-bg': '#241e18',
            '--c-cta-fg': '#f3efe8'
          }
        },
        {
          id: 'basalt',
          name: '玄武岩展厅',
          dot: '#292524',
          vars: {
            '--c-bg': '#1b1a18',
            '--c-surface': '#262421',
            '--c-text': '#f2efe9',
            '--c-muted': '#a19b92',
            '--c-accent': '#d6a46c',
            '--c-accent-fg': '#1b1a18',
            '--c-highlight': '#d6a46c',
            '--c-highlight-fg': '#1b1a18',
            '--c-badge-bg': '#d6a46c',
            '--c-badge-fg': '#1b1a18',
            '--c-border': 'rgba(242,239,233,0.22)',
            '--c-cta-bg': '#f2efe9',
            '--c-cta-fg': '#1b1a18'
          }
        }
      ]
    },
    // ==================== ✦ 设计师高定系列 (Atelier Collection) ====================
    {
      id: 'risograph',
      categories: ['atelier', 'arch', 'ai'],
      name: 'Riso 孔版画',
      shortName: 'Riso孔版',
      tagline: '高定 · 独立艺书双色叠印质感',
      frameLabel: '孔版套印画框',
      defaultBadge: 'RISO PRINT · 02',
      defaultFooterCta: 'EDITION 01 · 右滑翻阅完整版 →',
      swatch: ['#f5f1e6', '#1e3888', '#ff4d3d'],
      palettes: [
        {
          id: 'klein-coral',
          name: '克莱因×珊瑚',
          dot: '#1e3888',
          vars: {
            '--c-bg': '#f4efe2',
            '--c-surface': '#ebe4d3',
            '--c-text': '#172c70',
            '--c-muted': '#47598f',
            '--c-accent': '#ff4d3d',
            '--c-accent-fg': '#fffdf7',
            '--c-ink1': '#1e3888',
            '--c-ink2': '#ff4d3d',
            '--c-highlight': '#ff4d3d',
            '--c-highlight-fg': '#fffdf7',
            '--c-badge-bg': '#1e3888',
            '--c-badge-fg': '#f4efe2',
            '--c-border': '#172c70',
            '--c-cta-bg': '#172c70',
            '--c-cta-fg': '#f4efe2'
          }
        },
        {
          id: 'pine-vermilion',
          name: '松绿×朱砂',
          dot: '#145a41',
          vars: {
            '--c-bg': '#f5f2e8',
            '--c-surface': '#e9e4d5',
            '--c-text': '#114a36',
            '--c-muted': '#466f5f',
            '--c-accent': '#e6392e',
            '--c-accent-fg': '#fffdf7',
            '--c-ink1': '#145a41',
            '--c-ink2': '#e6392e',
            '--c-highlight': '#e6392e',
            '--c-highlight-fg': '#fffdf7',
            '--c-badge-bg': '#145a41',
            '--c-badge-fg': '#f5f2e8',
            '--c-border': '#114a36',
            '--c-cta-bg': '#114a36',
            '--c-cta-fg': '#f5f2e8'
          }
        },
        {
          id: 'indigo-ochre',
          name: '靛青×明黄',
          dot: '#f59e0b',
          vars: {
            '--c-bg': '#f4f1ea',
            '--c-surface': '#eae5d8',
            '--c-text': '#1c244b',
            '--c-muted': '#515a80',
            '--c-accent': '#f0a500',
            '--c-accent-fg': '#1c244b',
            '--c-ink1': '#1c244b',
            '--c-ink2': '#f0a500',
            '--c-highlight': '#f0a500',
            '--c-highlight-fg': '#1c244b',
            '--c-badge-bg': '#1c244b',
            '--c-badge-fg': '#f4f1ea',
            '--c-border': '#1c244b',
            '--c-cta-bg': '#1c244b',
            '--c-cta-fg': '#ffd166'
          }
        }
      ]
    },
    {
      id: 'bauhaus',
      categories: ['atelier', 'arch', 'sport'],
      name: '包豪斯构成',
      shortName: '包豪斯',
      tagline: '高定 · 现代主义建筑几何海报',
      frameLabel: '几何构成相框',
      defaultBadge: 'BAUHAUS 1926',
      defaultFooterCta: 'FORM FOLLOWS FUNCTION →',
      swatch: ['#f2ece1', '#d63426', '#1b4785'],
      palettes: [
        {
          id: 'dessau',
          name: '德绍三原色',
          dot: '#d63426',
          vars: {
            '--c-bg': '#f2ece1',
            '--c-surface': '#e7dfd0',
            '--c-text': '#121212',
            '--c-muted': '#4a4742',
            '--c-accent': '#d63426',
            '--c-accent-fg': '#f7f3eb',
            '--c-geo1': '#d63426',
            '--c-geo2': '#1b4785',
            '--c-geo3': '#eab308',
            '--c-highlight': '#d63426',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#121212',
            '--c-badge-fg': '#f2ece1',
            '--c-border': '#121212',
            '--c-cta-bg': '#121212',
            '--c-cta-fg': '#f2ece1'
          }
        },
        {
          id: 'terracotta',
          name: '陶土黑石',
          dot: '#c2410c',
          vars: {
            '--c-bg': '#efeae2',
            '--c-surface': '#e5ddd2',
            '--c-text': '#181615',
            '--c-muted': '#575049',
            '--c-accent': '#c2410c',
            '--c-accent-fg': '#ffffff',
            '--c-geo1': '#c2410c',
            '--c-geo2': '#181615',
            '--c-geo3': '#d4a373',
            '--c-highlight': '#c2410c',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#181615',
            '--c-badge-fg': '#efeae2',
            '--c-border': '#181615',
            '--c-cta-bg': '#181615',
            '--c-cta-fg': '#efeae2'
          }
        },
        {
          id: 'cobalt-noir',
          name: '夜蓝构成',
          dot: '#1d4ed8',
          vars: {
            '--c-bg': '#141517',
            '--c-surface': '#1e2024',
            '--c-text': '#f4f1ea',
            '--c-muted': '#9c9890',
            '--c-accent': '#e6392e',
            '--c-accent-fg': '#ffffff',
            '--c-geo1': '#e6392e',
            '--c-geo2': '#2563eb',
            '--c-geo3': '#f59e0b',
            '--c-highlight': '#e6392e',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#f4f1ea',
            '--c-badge-fg': '#141517',
            '--c-border': 'rgba(244,241,234,0.35)',
            '--c-cta-bg': '#f4f1ea',
            '--c-cta-fg': '#141517'
          }
        }
      ]
    },
    {
      id: 'wabisabi',
      categories: ['atelier', 'arch'],
      name: '侘寂光影册',
      shortName: '侘寂光影',
      tagline: '高定 · 灰泥窗影 + 东方竖排留白',
      frameLabel: '东方画轴装裱框',
      defaultBadge: '空间与光',
      defaultFooterCta: '静观细节 · 右滑翻页 →',
      swatch: ['#e6dfd3', '#3b332b', '#a63a2b'],
      palettes: [
        {
          id: 'plaster',
          name: '暖灰泥墙',
          dot: '#b8a996',
          vars: {
            '--c-bg': '#e5ded1',
            '--c-surface': '#ede8dd',
            '--c-text': '#2a241e',
            '--c-muted': '#6d6256',
            '--c-accent': '#a63a2b',
            '--c-accent-fg': '#f7f3ec',
            '--c-beam': 'rgba(255, 250, 238, 0.58)',
            '--c-highlight': '#a63a2b',
            '--c-highlight-fg': '#f7f3ec',
            '--c-badge-bg': '#a63a2b',
            '--c-badge-fg': '#f7f3ec',
            '--c-border': 'rgba(42, 36, 30, 0.22)',
            '--c-cta-bg': '#2a241e',
            '--c-cta-fg': '#e5ded1'
          }
        },
        {
          id: 'moss-stone',
          name: '枯山水苔',
          dot: '#5c6654',
          vars: {
            '--c-bg': '#e0e1d8',
            '--c-surface': '#eaebe4',
            '--c-text': '#222620',
            '--c-muted': '#5b6356',
            '--c-accent': '#4a5d43',
            '--c-accent-fg': '#f4f5f0',
            '--c-beam': 'rgba(252, 255, 245, 0.52)',
            '--c-highlight': '#4a5d43',
            '--c-highlight-fg': '#f4f5f0',
            '--c-badge-bg': '#4a5d43',
            '--c-badge-fg': '#f4f5f0',
            '--c-border': 'rgba(34, 38, 32, 0.22)',
            '--c-cta-bg': '#222620',
            '--c-cta-fg': '#e0e1d8'
          }
        },
        {
          id: 'sumi',
          name: '松烟暗茶',
          dot: '#2b2623',
          vars: {
            '--c-bg': '#1d1a17',
            '--c-surface': '#282420',
            '--c-text': '#ebe4d8',
            '--c-muted': '#9f9486',
            '--c-accent': '#c95c3f',
            '--c-accent-fg': '#fff8f0',
            '--c-beam': 'rgba(255, 224, 181, 0.14)',
            '--c-highlight': '#c95c3f',
            '--c-highlight-fg': '#fff8f0',
            '--c-badge-bg': '#c95c3f',
            '--c-badge-fg': '#fff8f0',
            '--c-border': 'rgba(235, 228, 216, 0.18)',
            '--c-cta-bg': '#ebe4d8',
            '--c-cta-fg': '#1d1a17'
          }
        }
      ]
    },
    {
      id: 'braun',
      categories: ['atelier', 'ai', 'sport'],
      name: '博朗工业面板',
      shortName: '博朗工业',
      tagline: '高定 · Rams × TE 实体硬件质感',
      frameLabel: '内凹显示屏视窗',
      defaultBadge: 'MODEL // T-01',
      defaultFooterCta: 'SPEC SHEET · NEXT CHANNEL →',
      swatch: ['#d8d8d4', '#ff4f00', '#1d1e20'],
      palettes: [
        {
          id: 'rams-silver',
          name: '博朗银灰',
          dot: '#ff4f00',
          vars: {
            '--c-bg': '#dadad5',
            '--c-surface': '#e7e7e2',
            '--c-recess': '#c9c9c3',
            '--c-text': '#18191b',
            '--c-muted': '#5c5e62',
            '--c-accent': '#ff4f00',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#18191b',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#18191b',
            '--c-badge-fg': '#ffffff',
            '--c-border': 'rgba(24, 25, 27, 0.18)',
            '--c-cta-bg': '#18191b',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'te-black',
          name: '阳极黑铝',
          dot: '#f97316',
          vars: {
            '--c-bg': '#1b1c1f',
            '--c-surface': '#24262b',
            '--c-recess': '#121316',
            '--c-text': '#f1f2f4',
            '--c-muted': '#8f949e',
            '--c-accent': '#ff5a1f',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#ff5a1f',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#ff5a1f',
            '--c-badge-fg': '#ffffff',
            '--c-border': 'rgba(255, 255, 255, 0.12)',
            '--c-cta-bg': '#ff5a1f',
            '--c-cta-fg': '#ffffff'
          }
        },
        {
          id: 'field-beige',
          name: '复古仪米白',
          dot: '#eab308',
          vars: {
            '--c-bg': '#e6e1d5',
            '--c-surface': '#f1ede3',
            '--c-recess': '#d5cfc0',
            '--c-text': '#201e1b',
            '--c-muted': '#676258',
            '--c-accent': '#d9381e',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#201e1b',
            '--c-highlight-fg': '#facc15',
            '--c-badge-bg': '#201e1b',
            '--c-badge-fg': '#facc15',
            '--c-border': 'rgba(32, 30, 27, 0.18)',
            '--c-cta-bg': '#201e1b',
            '--c-cta-fg': '#f1ede3'
          }
        }
      ]
    },
    {
      id: 'aura',
      categories: ['atelier', 'ai', 'sport'],
      name: '光影弥散高定',
      shortName: '光影弥散',
      tagline: '高定 · 有机光晕 + 胶片颗粒质感',
      frameLabel: '磨砂折射玻璃框',
      defaultBadge: 'AURA EDITION',
      defaultFooterCta: 'EXPLORE MORE →',
      swatch: ['#0b0a0e', '#ff6b35', '#f7c59f'],
      palettes: [
        {
          id: 'ember',
          name: '熔岩琥珀光',
          dot: '#ff6b35',
          vars: {
            '--c-bg': '#0c0a0b',
            '--c-surface': 'rgba(255, 255, 255, 0.06)',
            '--c-text': '#faf6f0',
            '--c-muted': '#c4b8aa',
            '--c-accent': '#ff7847',
            '--c-accent-fg': '#160904',
            '--c-orb1': '#ff5400',
            '--c-orb2': '#ffb703',
            '--c-orb3': '#9d0208',
            '--c-highlight': 'rgba(255, 120, 71, 0.28)',
            '--c-highlight-fg': '#ffddba',
            '--c-badge-bg': 'rgba(255, 255, 255, 0.12)',
            '--c-badge-fg': '#fff5eb',
            '--c-border': 'rgba(255, 240, 224, 0.22)',
            '--c-cta-bg': 'rgba(255, 255, 255, 0.1)',
            '--c-cta-fg': '#faf6f0'
          }
        },
        {
          id: 'glacier',
          name: '冰川极光青',
          dot: '#2dd4bf',
          vars: {
            '--c-bg': '#070c10',
            '--c-surface': 'rgba(255, 255, 255, 0.06)',
            '--c-text': '#f0fdfa',
            '--c-muted': '#a5c4c7',
            '--c-accent': '#2dd4bf',
            '--c-accent-fg': '#042f2e',
            '--c-orb1': '#0ea5e9',
            '--c-orb2': '#14b8a6',
            '--c-orb3': '#1e3a8a',
            '--c-highlight': 'rgba(45, 212, 191, 0.24)',
            '--c-highlight-fg': '#99f6e4',
            '--c-badge-bg': 'rgba(255, 255, 255, 0.12)',
            '--c-badge-fg': '#e0f2fe',
            '--c-border': 'rgba(204, 251, 241, 0.22)',
            '--c-cta-bg': 'rgba(255, 255, 255, 0.1)',
            '--c-cta-fg': '#f0fdfa'
          }
        },
        {
          id: 'pearl',
          name: '晨雾珍珠白',
          dot: '#e8b4a2',
          vars: {
            '--c-bg': '#f6f3ef',
            '--c-surface': 'rgba(255, 255, 255, 0.68)',
            '--c-text': '#1c1917',
            '--c-muted': '#57534e',
            '--c-accent': '#c85a32',
            '--c-accent-fg': '#ffffff',
            '--c-orb1': '#f5a97f',
            '--c-orb2': '#a5d8ff',
            '--c-orb3': '#f3d5b5',
            '--c-highlight': 'rgba(200, 90, 50, 0.14)',
            '--c-highlight-fg': '#9a3412',
            '--c-badge-bg': 'rgba(28, 25, 23, 0.08)',
            '--c-badge-fg': '#1c1917',
            '--c-border': 'rgba(28, 25, 23, 0.16)',
            '--c-cta-bg': '#1c1917',
            '--c-cta-fg': '#faf7f2'
          }
        }
      ]
    },
    {
      id: 'monocle',
      categories: ['atelier', 'arch', 'ai'],
      name: '大刊建筑网格',
      shortName: '大刊网格',
      tagline: '高定 · El Croquis × Kinfolk 杂志排版',
      frameLabel: '画册裁切线图框',
      defaultBadge: 'MONOGRAPH',
      defaultFooterCta: 'CONTINUE READING · PAGE 02 →',
      swatch: ['#faf8f5', '#111111', '#9a3412'],
      palettes: [
        {
          id: 'ivory',
          name: '美术馆象牙白',
          dot: '#9a3412',
          vars: {
            '--c-bg': '#faf8f4',
            '--c-surface': '#f1ede6',
            '--c-text': '#111111',
            '--c-muted': '#57534e',
            '--c-accent': '#9a3412',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#9a3412',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#111111',
            '--c-badge-fg': '#faf8f4',
            '--c-border': '#111111',
            '--c-rule': 'rgba(17, 17, 17, 0.16)',
            '--c-cta-bg': '#111111',
            '--c-cta-fg': '#faf8f4'
          }
        },
        {
          id: 'slate',
          name: '冷岩精装刊',
          dot: '#1e40af',
          vars: {
            '--c-bg': '#f4f5f7',
            '--c-surface': '#e9ecf0',
            '--c-text': '#0f172a',
            '--c-muted': '#475569',
            '--c-accent': '#1e40af',
            '--c-accent-fg': '#ffffff',
            '--c-highlight': '#1e40af',
            '--c-highlight-fg': '#ffffff',
            '--c-badge-bg': '#0f172a',
            '--c-badge-fg': '#f4f5f7',
            '--c-border': '#0f172a',
            '--c-rule': 'rgba(15, 23, 42, 0.16)',
            '--c-cta-bg': '#0f172a',
            '--c-cta-fg': '#f4f5f7'
          }
        },
        {
          id: 'obsidian',
          name: '黑曜典藏刊',
          dot: '#d4af37',
          vars: {
            '--c-bg': '#111111',
            '--c-surface': '#1b1b1b',
            '--c-text': '#f5f2eb',
            '--c-muted': '#a19d95',
            '--c-accent': '#d9a441',
            '--c-accent-fg': '#111111',
            '--c-highlight': '#d9a441',
            '--c-highlight-fg': '#111111',
            '--c-badge-bg': '#f5f2eb',
            '--c-badge-fg': '#111111',
            '--c-border': 'rgba(245, 242, 235, 0.4)',
            '--c-rule': 'rgba(245, 242, 235, 0.14)',
            '--c-cta-bg': '#f5f2eb',
            '--c-cta-fg': '#111111'
          }
        }
      ]
    }
  ];

  const COVER_BADGE_PRESETS = [
    '🔥 亲测有效',
    '🤖 AI 实测',
    '⚡ 效率翻倍',
    '🏃 燃脂打卡',
    '⛰ 户外实测',
    '🏛️ 空间解析',
    '📐 建筑干货',
    '📌 保姆级教程'
  ];

  const EXAMPLES = [
    {
      id: 'ai-workflow',
      label: '🤖 AI 提示词工作流',
      styleId: 'terminal',
      copy: `普通人用AI提效的**5个真实工作流**
每天省下 2 小时，零基础照抄直接用！

1. 先整理素材，再让 AI 动笔
❌ 错误做法：只丢一句话让它随便写，结果 AI 味极重
✅ 正确做法：把**核心观点 + 3条案例 + 字数限制**先列出来
> 工具负责放大杠杆，杠杆的支点始终是你自己的判断。

2. 建立自己的固定提示词模板库
把每次调出好结果的指令随手存进备忘录，下次直接换关键词复用，返工率直接降 80%。
- 周报/汇报总结模板
- 小红书爆款标题改写模板
- 长文章一键提炼思维导图模板

3. 把碎片灵感批量变成内容
通勤路上随手语音转文字记下想法，晚上花 3 分钟交给 AI 梳理逻辑结构，轻松保持稳定日更。

#AI提效 #提示词工程 #效率神器 #AI博主`
    },
    {
      id: 'sport-plan',
      label: '🏃 5公里配速训练',
      styleId: 'sport',
      copy: `30天把5公里跑进**25分钟的3个秘诀**
不伤膝盖、不靠硬扛，跑步新手直接照练！

1. 80% 跑量用「能聊天配速」完成
❌ 误区：每次出门都全力冲刺，跑完喘到怀疑人生
✅ 正确：把心率压在 **145~155 区间**，先打牢有氧底座，耐力涨得最快

2. 每周只安排 1 次间歇变速跑
- 热身慢跑 10 分钟激活关节
- 400米快跑 + 200米慢走，循环 6 组
- 跑后拉伸小腿与臀肌 8 分钟防酸痛

3. 步频提到 180，膝盖压力减半
小步幅、高步频，落地点尽量在身体重心正下方，坚持两周就能明显感觉跑起来更轻盈！
> 跑步不是和别人较劲，是和昨天的自己击掌。

#跑步打卡 #5公里训练 #运动博主 #科学减脂`
    },
    {
      id: 'arch-design',
      label: '🏛️ 建筑空间光影析',
      styleId: 'blueprint',
      copy: `让小空间瞬间显大2倍的**4个建筑光影手法**
从安藤忠雄到现代住宅，设计师私藏空间心法

1. 用「高侧窗」替代传统大落地窗
在墙体顶部开一道 35cm 高的狭长条窗，既保证私密性，又能让自然光沿着顶面漫反射，空间通透感翻倍。

2. 借景与框景：把窗外变成一幅画
- 走廊尽头留一扇窄框景窗，打破压抑感
- 室内材质尽量控制在 **3 种以内**，让光线成为主角
- 避免主灯直射，优先使用 2700K~3000K 洗墙间接光

3. 动线折叠：用半墙与格栅划分层次
不砌死实体墙，用 1.1m 矮墙或竖向木格栅做视线隔断，人在空间里走动时会有「步移景异」的画廊体验。
> 建筑的本质不是砌墙，而是围合出光与风的容器。

#建筑设计 #空间美学 #光影设计 #室内建筑`
    },
    {
      id: 'pitfalls',
      label: '🔥 爆款避坑盘点',
      styleId: 'bold',
      copy: `做小红书前**必须避开的3个大坑**
新手少走半年弯路，血泪总结直接抄作业！

1. 封面字太小，信息流里根本看不清
手机双列瀑布流每张图只有拇指宽，封面一定要**核心词放大 + 强对比色块**，3 秒内让人知道这篇能帮他解决什么问题。

2. 正文密密麻麻像论文，没人有耐心看完
- 每页控制在 80~140 字最舒服
- 善用数字编号和 ✅/❌ 对比
- 重点句子加粗高亮，让用户扫一眼就能收藏

#小红书运营 #自媒体干货 #新手避坑`
    },
    {
      id: 'single-card',
      label: '✨ 单图建筑金句',
      styleId: 'concrete',
      copy: `光赋予空间**呼吸与时间感**
好的设计从不喧宾夺主，只是安静地承接生活。
#建筑设计 #空间哲学`
    }
  ];

  function getStyleById(id) {
    return STYLES.find(s => s.id === id) || STYLES[0];
  }

  function getPalette(styleId, paletteId) {
    const style = getStyleById(styleId);
    return style.palettes.find(p => p.id === paletteId) || style.palettes[0];
  }

  global.XHS_CONFIG = {
    CATEGORIES,
    STYLES,
    COVER_BADGE_PRESETS,
    EXAMPLES,
    getStyleById,
    getPalette
  };
})(window);
