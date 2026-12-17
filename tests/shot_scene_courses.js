const { launch, PORT, sleep } = require('./cdp');
const fs = require('fs');
(async () => {
  const { cdp, close } = await launch();
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 430, height: 900, deviceScaleFactor: 1, mobile: true });
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(900);
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};localStorage.removeItem('lvyin_spanish_v2');true");
  await cdp.send('Page.reload'); await sleep(800);
  // 进入转会市场场景（攒词tab）
  await cdp.eval(`(function(){var c=[].slice.call(document.querySelectorAll('#sceneGrid .scene-card')).find(function(x){return x.querySelector('.sc-title').textContent.trim()==='转会市场'});c&&c.click();return !!c})()`);
  await sleep(150);
  let r = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  fs.writeFileSync('/workspace/绿茵西语/转会场景_攒词页.png', Buffer.from(r.data, 'base64'));
  // 进入第一个专属关卡学习页
  await cdp.eval(`(function(){var r=[].slice.call(document.querySelectorAll('#paneWords .list-row')).find(function(x){return x.getAttribute('data-lesson')==='TRF-1'});r&&r.click();return !!r})()`);
  await sleep(150);
  r = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  fs.writeFileSync('/workspace/绿茵西语/转会场景_专属词关.png', Buffer.from(r.data, 'base64'));
  console.log('截图完成');
  await close();
})().catch(e => { console.error(e.message); process.exit(2); });
