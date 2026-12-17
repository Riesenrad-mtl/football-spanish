const { launch, sleep, PORT } = require('./cdp.js');
const fs = require('fs');
(async () => {
  const { cdp, close } = await launch();
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(800);
  await cdp.eval("document.querySelector('[data-scene]').click()"); await sleep(200);
  await cdp.send('Page.captureScreenshot', {format:'png'}).then(r=>fs.writeFileSync('tests/s1-words.png',Buffer.from(r.data,'base64')));
  await cdp.eval("document.querySelector('.seg[data-tab=passages]').click()"); await sleep(200);
  await cdp.send('Page.captureScreenshot', {format:'png'}).then(r=>fs.writeFileSync('tests/s2-passages.png',Buffer.from(r.data,'base64')));
  await cdp.eval("document.querySelector('.seg[data-tab=words]').click()"); await sleep(150);
  await cdp.eval("document.querySelector('#paneWords .list-row').click()"); await sleep(200);
  await cdp.send('Page.captureScreenshot', {format:'png'}).then(r=>fs.writeFileSync('tests/s3-study.png',Buffer.from(r.data,'base64')));
  console.log('截图完成');
  await close();
})().catch(e=>{console.error(e.message);process.exit(1)});
