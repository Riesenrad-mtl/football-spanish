/* 边界与健壮性测试 */
const { launch, PORT, sleep } = require('./cdp');

(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = (m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(900);
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};true");

  const issues = []; let n = 0;
  const add = (m) => issues.push((++n) + '. ' + m);
  async function reset() {
    await cdp.eval("localStorage.removeItem('lvyin_spanish_v2')");
    await cdp.send('Page.reload'); await sleep(600);
    await cdp.eval("window.confirm=function(){return true};window.alert=function(){};true");
  }
  async function ev(expr) { try { return await cdp.eval(expr); } catch (e) { return 'ERR:' + e.message; } }

  // B1: 损坏 JSON
  await cdp.eval("localStorage.setItem('lvyin_spanish_v2','{bad json')");
  await cdp.send('Page.reload'); await sleep(700);
  if (await ev("document.querySelectorAll('#sceneGrid .scene-card').length") !== 13) add('B1 损坏localStorage导致渲染异常');
  await reset();

  // B2: 数字型 localStorage
  await cdp.eval("localStorage.setItem('lvyin_spanish_v2','123')");
  await cdp.send('Page.reload'); await sleep(600);
  if (await ev("document.querySelectorAll('#sceneGrid .scene-card').length") !== 13) add('B2 数字型localStorage导致渲染异常');
  await reset();

  // B3: 无语音合成，点朗读本段不崩溃
  const r3 = await ev("(function(){try{window.speechSynthesis=undefined;var cs=document.querySelectorAll('#sceneGrid .scene-card');cs[0].click();document.querySelector('.seg[data-tab=passages]').click();var c=document.querySelector('#panePassages .passage-card');if(!c)return 'no card';c.click();var t=document.querySelector('#pdBody .pd-para-speak');if(!t)return 'no tool';t.click();return 'ok'}catch(e){return e.message}})()");
  if (r3 !== 'ok') add('B3 无语音合成异常:' + r3);
  await reset();

  // B4: 快速连点场景
  const r4 = await ev("(function(){var cs=document.querySelectorAll('#sceneGrid .scene-card');for(var i=0;i<cs.length;i++)cs[i].click();return document.getElementById('sceneTitle').textContent.length>0})()");
  if (r4 !== true) add('B4 快速连点场景状态异常');
  await reset();

  // B5: 折叠理解题解析文本安全渲染
  await ev("(function(){document.querySelectorAll('#sceneGrid .scene-card')[0].click();document.querySelector('.seg[data-tab=passages]').click();var c=document.querySelector('#panePassages .passage-card');if(c)c.click()})()"); await sleep(80);
  const r5 = await ev("(function(){var ex=document.querySelector('#pdQuiz .quiz-explain');return ex&&ex.textContent.indexOf('解析')>=0?'ok':'no explain'})()");
  if (r5 !== 'ok') add('B5 理解题解析渲染异常:' + r5);

  // B6: 理解题重复点击（折叠区内 DOM 仍可点）
  const r6 = await ev("(function(){var card=document.querySelector('#pdQuiz .quiz-card');if(!card)return 'no quiz';var opts=card.querySelectorAll('.quiz-opt');opts[0].click();var first=card.querySelector('.right')?.textContent;opts[opts.length-1].click();var second=card.querySelector('.right')?.textContent;return first===second?'stable':'changed'})()");
  if (r6 !== 'stable') add('B6 理解题重复点击异常:' + r6);

  // B7: 重置后学习进度清零
  await reset();
  await ev("document.getElementById('resetBtn').click()"); await sleep(100);
  const r7 = await ev("(function(){var p=JSON.parse(localStorage.getItem('lvyin_spanish_v2')||'{}');return Object.keys(p.learned||{}).length===0})()");
  if (r7 !== true) add('B7 重置后进度未清零');

  console.log('=== 边界测试问题数:', issues.length, '===');
  issues.forEach(x => console.log(x));
  console.log('=== JS错误:', errors.length ? errors.join(' | ') : '无', '===');
  close();
})().catch(e => { console.error('崩溃:', e); process.exit(1); });
