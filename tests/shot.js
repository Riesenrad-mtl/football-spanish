/* 截图：首页、场景、语篇，供视觉审查 */
const { launch, PORT, sleep } = require('./cdp');
const fs = require('fs');

(async () => {
  const { cdp, close } = await launch();
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(900);
  await cdp.eval("localStorage.removeItem('lvyin_spanish_v2');true");
  await cdp.send('Page.reload'); await sleep(700);

  async function shot(name) {
    const r = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    fs.writeFileSync('/workspace/绿茵西语/tests/' + name + '.png', Buffer.from(r.data, 'base64'));
    console.log('截图:', name);
  }
  await shot('01-home');
  // 场景
  await cdp.eval("document.querySelectorAll('#sceneGrid .scene-card')[1].click()"); await sleep(300);
  await shot('02-scene');
  // 语篇
  await cdp.eval("document.querySelector('.seg[data-tab=passages]').click()"); await sleep(150);
  await cdp.eval("document.querySelector('#panePassages .passage-card').click()"); await sleep(300);
  await shot('03-passage');
  // 点词弹层
  await cdp.eval("var w=document.querySelector('#pdBody .pd-word .w');if(w)w.click()"); await sleep(200);
  await shot('04-wordpop');
  close();
})().catch(e => { console.error(e); process.exit(1); });
