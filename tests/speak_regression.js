const { launch, PORT, sleep } = require('./cdp');
(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = (m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(900);
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};localStorage.removeItem('lvyin_spanish_v2');true");
  await cdp.send('Page.reload'); await sleep(800);
  await cdp.eval(`
    window.__speakCount = 0;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel = function(){};
      window.speechSynthesis.speak = function(){ window.__speakCount++; };
      window.speechSynthesis.getVoices = function(){ return []; };
    }
    true
  `);
  await cdp.eval("document.querySelectorAll('#sceneGrid .scene-card')[0].click()");
  await sleep(80);
  await cdp.eval("document.querySelector('.seg[data-tab=passages]').click()");
  await sleep(80);
  await cdp.eval("document.querySelector('#panePassages .passage-card').click()");
  await sleep(150);
  const issues = [];

  // 0) 每段落都应有朗读按钮
  const btnN = await cdp.eval("document.querySelectorAll('#pdBody .pd-para-speak').length");
  const paraN = await cdp.eval("document.querySelectorAll('#pdBody .pd-para').length");
  if (btnN !== paraN) issues.push('朗读按钮数与段落数不符: '+btnN+' vs '+paraN);
  if (await cdp.eval("!!document.querySelector('#pdBody .pd-es.playable')")) issues.push('正文仍残留 playable 可点朗读');

  // 1) 点正文空白处：不朗读
  await cdp.eval("document.querySelector('#pdBody .pd-es').click()");
  await sleep(50);
  if (await cdp.eval("window.__speakCount") !== 0) issues.push('点正文触发了朗读');

  // 2) 点词本身：弹释义，不朗读
  await cdp.eval("document.querySelector('#pdBody .pd-word .w').click()");
  await sleep(50);
  if (await cdp.eval("window.__speakCount") !== 0) issues.push('点词触发了朗读');

  // 3) 点释义弹层内部：不朗读
  const hasPop = await cdp.eval("!!document.querySelector('#pdBody .pd-word.open .pw-zh')");
  if (hasPop) {
    await cdp.eval("document.querySelector('#pdBody .pd-word.open .pw-zh').click()");
    await sleep(50);
    if (await cdp.eval("window.__speakCount") !== 0) issues.push('点释义弹层触发了朗读');
  }

  // 4) 点"朗读本段"按钮：朗读一次
  await cdp.eval("document.querySelector('#pdBody .pd-para-speak').click()");
  await sleep(50);
  if (await cdp.eval("window.__speakCount") !== 1) issues.push('点朗读按钮未朗读1次, count='+await cdp.eval("window.__speakCount"));

  console.log('=== 朗读按钮回归测试 ===');
  console.log('问题数:', issues.length);
  issues.forEach((x,i)=>console.log((i+1)+'. '+x));
  console.log('JS错误:', errors.length ? errors.join(' | ') : '无');
  close();
})();
