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

  const issues = [];
  const chk = (cond, msg) => { if (!cond) issues.push(msg); };

  const scenes = [
    { name: '转会市场', expectLesson: '签约与官宣', firstId: 'TRF-1', minP: 21 },
    { name: '伤病与康复', expectLesson: '伤病与医疗', firstId: 'INJ-1', minP: 20 },
    { name: '青训与小将', expectLesson: '青训体系', firstId: 'ACA-1', minP: 20 },
    { name: '教练与换帅', expectLesson: '换帅与任命', firstId: 'COA-1', minP: 20 }
  ];

  for (const s of scenes) {
    // 从首页点击场景卡进入
    const clicked = await cdp.eval(`(function(){
      var cards=[].slice.call(document.querySelectorAll('#sceneGrid .scene-card'));
      var c=cards.find(function(x){return x.querySelector('.sc-title').textContent.trim()==='${s.name}'});
      if(c){c.click();return true}return false;
    })()`);
    chk(clicked, s.name + ' 场景卡不存在');
    if (!clicked) continue;
    await sleep(80);

    const rows = await cdp.eval(`[].slice.call(document.querySelectorAll('#paneWords .list-row')).map(function(r){return {id:r.getAttribute('data-lesson'),title:r.querySelector('.lr-title').textContent.trim()}})`);
    chk(rows.some(r => r.title === s.expectLesson), s.name + ' 攒词tab缺专属关卡「' + s.expectLesson + '」，实际: ' + rows.map(r=>r.title).join('/'));
    chk(rows.length >= 2, s.name + ' 关卡数不足（应≥2，含HF）: ' + rows.length);

    // 点进专属第一个关卡
    await cdp.eval(`(function(){var r=[].slice.call(document.querySelectorAll('#paneWords .list-row')).find(function(x){return x.getAttribute('data-lesson')==='${s.firstId}'});if(r)r.click();return !!r})()`); await sleep(100);
    const studyTitle = await cdp.eval(`document.querySelector('#studyTitle') && document.querySelector('#studyTitle').textContent.trim()`);
    chk(studyTitle === s.expectLesson, s.name + ' 学习页标题不符: ' + studyTitle);
    const cardCount = await cdp.eval(`document.querySelectorAll('#studyBody .study-card').length`);
    chk(cardCount === 10, s.name + ' 学习页词条数应为10，实际: ' + cardCount);

    // studyBack 返回场景，再切语篇tab
    await cdp.eval(`document.querySelector('#studyBack').click()`); await sleep(70);
    await cdp.eval(`document.querySelector('.seg[data-tab=passages]').click()`); await sleep(80);
    const pCount = await cdp.eval(`document.querySelectorAll('#panePassages .passage-card').length`);
    chk(pCount >= s.minP, s.name + ' 语篇数应≥' + s.minP + '，实际: ' + pCount);

    // sceneBack 回首页
    await cdp.eval(`document.querySelector('#sceneBack').click()`); await sleep(60);
  }

  chk(errors.length === 0, 'JS异常: ' + errors.join(' | '));

  console.log('=== 四场景专属词关验证 ===');
  console.log('场景检查:', scenes.map(s => s.name).join(' / '));
  console.log('JS异常:', errors.length ? errors.join(' | ') : '无');
  console.log('问题数:', issues.length);
  issues.forEach(i => console.log('  ✗ ' + i));
  if (!issues.length) console.log('全部通过 ✓');
  await close();
  process.exit(issues.length ? 1 : 0);
})().catch(e => { console.error('测试异常:', e.message); process.exit(2); });
