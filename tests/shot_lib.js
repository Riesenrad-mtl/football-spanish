const { launch, sleep, PORT } = require('./cdp.js');
const fs = require('fs');
(async () => {
  const { cdp, close } = await launch();
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` }); await sleep(800);
  // 造几个词
  await cdp.eval("(function(){var p=JSON.parse(localStorage.getItem('lvyin_spanish_v2')||'{}');p.learned=p.learned||{};['el campo','golear','la grada'].forEach(function(w,i){p.learned['k'+i]=true;p.passageWords=p.passageWords||{};p.passageWords['k'+i]={w:w,zh:['球场','大胜','看台'][i],from:'语篇 · 伯纳乌'};});localStorage.setItem('lvyin_spanish_v2',JSON.stringify(p));})()");
  await cdp.send('Page.reload'); await sleep(700);
  await cdp.eval("document.getElementById('quickMaster').click()"); await sleep(150);
  await cdp.send('Page.captureScreenshot',{format:'png'}).then(r=>fs.writeFileSync('tests/lib.png',Buffer.from(r.data,'base64')));
  console.log('背诵库截图完成');
  await close();
})().catch(e=>{console.error(e.message);process.exit(1)});
