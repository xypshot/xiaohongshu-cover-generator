import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const readme = readFileSync('README.md', 'utf8');

// 新版式：必须提供 5 套可切换的新封面
for (const style of [10, 11, 12, 13, 14]) {
  if (!html.includes(`data-style="${style}"`)) throw new Error(`缺少新版式 ${style}`);
}

// 右下角文案坞：新版式共享固定右下角区域
if (!html.includes('.copy-dock')) throw new Error('缺少右下角文案坞样式');

// 移动端：必须包含动作栏与安全区适配
if (!html.includes('.action-bar')) throw new Error('缺少移动端动作栏');
if (!html.includes('env(safe-area-inset-bottom)')) throw new Error('缺少 iOS 安全区适配');

// 保存能力：必须支持选择输出目录、按标题建资料夹、移动端降级下载
for (const token of ['saveProject(event)', 'showDirectoryPicker', 'getDirectoryHandle', '手机/浏览器下载模式']) {
  if (!html.includes(token)) throw new Error(`缺少保存能力标记：${token}`);
}

// 文档需要同步实际版式数量
if (!readme.includes('14 种版式')) throw new Error('README 未更新为 14 种版式');

// 脚本语法必须可解析
const script = html.match(/<script>([\s\S]*)<\/script>/)?.[1];
if (!script) throw new Error('未找到主脚本');
new Function(script);
console.log('全部检查通过');


