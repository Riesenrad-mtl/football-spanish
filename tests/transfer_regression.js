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
  // reload 会清掉 window.confirm 覆盖；导入按钮会弹 confirm，需重新注入以免 CDP 主线程被原生弹窗阻塞
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};true");
  const issues = [];
  const chk = (cond, msg) => { if (!cond) issues.push(msg); };
  const KEY = 'lvyin_spanish_v2';

  // ---- 旧设备：制造一些进度 ----
  // 进入语篇，加入一个词 + 完成精读
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()"); await sleep(70);
  await cdp.eval("document.querySelector('.seg[data-tab=passages]').click()"); await sleep(70);
  await cdp.eval("document.querySelector('#panePassages .passage-card').click()"); await sleep(120);
  await cdp.eval("document.querySelector('#pdBody .pd-word .pw-add').click()"); await sleep(50);
  await cdp.eval("document.querySelector('#pdDone').click()"); await sleep(50);
  const learnedBefore = await cdp.eval(`JSON.parse(localStorage.getItem('${KEY}')).learned && Object.keys(JSON.parse(localStorage.getItem('${KEY}')).learned).length`);
  const doneBefore = await cdp.eval(`Object.keys(JSON.parse(localStorage.getItem('${KEY}')).passagesDone).length`);
  chk(learnedBefore > 0, '旧设备未制造出背诵词，前置失败');
  chk(doneBefore > 0, '旧设备未制造出精读记录，前置失败');

  // 打开转移弹窗，读取转移码
  await cdp.eval("document.querySelector('#transferBtn').click()"); await sleep(80);
  chk(await cdp.eval("!document.querySelector('#transferOverlay').classList.contains('hidden')"), '转移弹窗未打开');
  const code = await cdp.eval("document.querySelector('#transferOut').value");
  chk(code.indexOf('LYXY1:') === 0, '转移码缺少版本前缀');
  chk(code.length > 100, '转移码过短，疑似未包含数据');

  // ---- 新设备：清空进度并重载（模拟真正的空设备，内存进度也要重置）----
  await cdp.eval("document.querySelector('#transferClose').click()"); await sleep(50);
  await cdp.eval(`localStorage.removeItem('${KEY}');true`);
  await cdp.send('Page.reload'); await sleep(800);
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};true");
  await cdp.eval("document.querySelector('#transferBtn').click()"); await sleep(80);
  const codeEmpty = await cdp.eval("document.querySelector('#transferOut').value");
  // 空进度的转移码应比有数据的短
  chk(codeEmpty.length < code.length, '清空后转移码未变小，进度可能未清空');

  // ---- 导入 ----
  await cdp.eval("(function(){var t=document.querySelector('#transferIn');t.value=" + JSON.stringify(code) + ";t.dispatchEvent(new Event('input',{bubbles:true}));return true})()"); await sleep(50);
  await cdp.eval("document.querySelector('#transferImport').click()"); await sleep(120);
  const learnedAfter = await cdp.eval(`(function(){var p=JSON.parse(localStorage.getItem('${KEY}'));return p&&p.learned?Object.keys(p.learned).length:0})()`);
  const doneAfter = await cdp.eval(`(function(){var p=JSON.parse(localStorage.getItem('${KEY}'));return p&&p.passagesDone?Object.keys(p.passagesDone).length:0})()`);
  chk(learnedAfter === learnedBefore, '导入后背诵词数不符: ' + learnedAfter + ' vs ' + learnedBefore);
  chk(doneAfter === doneBefore, '导入后精读数不符: ' + doneAfter + ' vs ' + doneBefore);
  chk(await cdp.eval("document.querySelector('#transferOverlay').classList.contains('hidden')"), '导入成功后弹窗未关闭');

  // ---- 非法码不覆盖 ----
  await cdp.eval("document.querySelector('#transferBtn').click()"); await sleep(60);
  await cdp.eval("(function(){var t=document.querySelector('#transferIn');t.value='这不是转移码';t.dispatchEvent(new Event('input',{bubbles:true}));return true})()"); await sleep(40);
  await cdp.eval("document.querySelector('#transferImport').click()"); await sleep(80);
  const stillThere = await cdp.eval(`(function(){var p=JSON.parse(localStorage.getItem('${KEY}'));return p&&p.learned?Object.keys(p.learned).length:0})()`);
  chk(stillThere === learnedBefore, '非法码导入后进度被破坏');
  chk(await cdp.eval("!document.querySelector('#transferOverlay').classList.contains('hidden')"), '非法码导入后弹窗不应关闭');
  // Escape 关闭
  await cdp.eval("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))"); await sleep(50);
  chk(await cdp.eval("document.querySelector('#transferOverlay').classList.contains('hidden')"), 'Escape未关闭弹窗');

  console.log('=== 数据转移回归测试 ===');
  console.log('问题数:', issues.length);
  issues.forEach((x,i)=>console.log((i+1)+'. '+x));
  console.log('旧设备: 背诵词'+learnedBefore+' 精读'+doneBefore+' | 新设备导入后: 背诵词'+learnedAfter+' 精读'+doneAfter);
  console.log('JS错误:', errors.length ? errors.join(' | ') : '无');
  close();
})();
