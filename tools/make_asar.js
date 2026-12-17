/*
 * 把应用文件打成 app.asar，供离线打包脚本使用。
 * 用的是随项目附带的 asar-lib，不需要 npm install。
 */
const asar = require('./asar-lib/node_modules/@electron/asar');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'dist', 'win-unpacked', 'resources', 'app.asar');
const SRC = path.join(ROOT, '.asar-src');

const files = ['index.html', 'main.js', 'package.json', 'build/icon.ico', 'build/icon.png'];

fs.rmSync(SRC, { recursive: true, force: true });
for (const rel of files) {
  const dst = path.join(SRC, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(path.join(ROOT, rel), dst);
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.rmSync(OUT, { force: true });

asar.createPackage(SRC, OUT).then(() => {
  console.log('app.asar 已生成');
  fs.rmSync(SRC, { recursive: true, force: true });
}).catch(e => {
  console.error('app.asar 生成失败', e.message);
  fs.rmSync(SRC, { recursive: true, force: true });
  process.exit(1);
});
