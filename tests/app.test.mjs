import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const readme = readFileSync('README.md', 'utf8');

// V2 核心标记
for (const token of [
  '版面模板 V2.0',
  'dataset.templateId = template.id',
  'id="mainTitle"',
  'id="subtitle"',
  'id="dateText"',
  'id="seriesName"',
  'saveTemplate()',
  'resetTemplate()',
  'renderCoverCanvas',
  'resize-handle',
  'width-btn',
  'maxWidth',
  'grid-template-columns: repeat(3, minmax(0, 1fr))',
  'LOCAL_COVER_DATA',
  'assets/covers/local-data.js',
  'xhs-cover-v2-templates',
  'xhs-cover-v2-current',
  'xhs-cover-v2-custom-background',
  'customBackgroundInput',
  'buildCustomBackground',
  'class="draft-container"'
]) {
  if (!html.includes(token)) throw new Error(`缺少 V2 标记：${token}`);
}

if (html.includes('id="styleX"') || html.includes('id="styleY"')) {
  throw new Error('V2 不应再包含左右 X / 上下 Y 滑杆');
}

// 7 个版面模板与原始封面素材
for (let i = 1; i <= 7; i += 1) {
  const id = `cover-${String(i).padStart(2, '0')}`;
  const file = `assets/covers/${id}.png`;
  if (!existsSync(file)) throw new Error(`缺少封面素材：${file}`);
  if (!html.includes(`"${id}"`)) throw new Error(`缺少版面模板配置：${id}`);
}

if (!existsSync('assets/covers/local-data.js')) throw new Error('缺少本地导出数据 local-data.js');
if (!readme.includes('V2.0') || !readme.includes('版面模板')) throw new Error('README 未同步 V2.0');
if (!readme.includes('自定义底图')) throw new Error('README 未同步自定义底图功能');

// 主脚本必须可解析
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (!scripts.length) throw new Error('未找到主脚本');
new Function(scripts[scripts.length - 1][1]);

console.log('V2 检查通过');
