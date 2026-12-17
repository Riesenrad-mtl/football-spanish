const { launch, PORT, sleep } = require('./cdp');
(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = (m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(900);
  await cdp.eval("localStorage.removeItem('lvyin_spanish_v2');true");
  await cdp.send('Page.reload'); await sleep(800);
  const issues = [];
  const chk = (cond, msg) => { if (!cond) issues.push(msg); };

  // 1) 首页快捷统计卡全部已删；背诵库入口在顶栏（明显位置）
  chk(await cdp.eval("document.querySelectorAll('.quick-card').length===0"), '首页快捷统计卡未删干净');
  chk(await cdp.eval("!!document.getElementById('topLib')"), '顶栏背诵库入口缺失');
  // 2) 掌握度 section 已删
  chk(await cdp.eval("!document.getElementById('statMasterPct') && !document.getElementById('masterySeg')"), '掌握度条未删干净');
  // 3) 今日主卡 + 本周足迹仍在
  chk(await cdp.eval("!!document.querySelector('#heroStart.today-card') && document.querySelectorAll('#weekCalendar .fp-day').length===7"), '今日卡/日历缺失');

  // 进入语篇
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()"); await sleep(70);
  await cdp.eval("document.querySelector('.seg[data-tab=\"passages\"]').click()"); await sleep(70);
  await cdp.eval("document.querySelector('#panePassages .passage-card').click()"); await sleep(120);
  // 4) 工具栏只剩3个按钮，通篇朗读/听写已删
  chk(await cdp.eval("!document.getElementById('toolReadAll') && !document.getElementById('toolDictation')"), '通篇朗读/听写按钮未删干净');
  chk(await cdp.eval("document.querySelectorAll('.pd-toolbar .tool-btn').length===3"), '工具栏不是3个按钮');
  // 5) 理解题折叠，默认收起但题目在DOM
  chk(await cdp.eval("!!document.querySelector('#pdQuiz details.quiz-fold:not([open])')"), '理解题未默认折叠');
  chk(await cdp.eval("document.querySelectorAll('#pdQuiz .quiz-card').length>0"), '折叠后理解题不在DOM');

  // 6) speak 题型已删：跑多题不出现口语题
  await cdp.eval("document.querySelector('#passageBack').click()"); await sleep(60);
  await cdp.eval("document.querySelector('#sceneBack').click()"); await sleep(60);
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()"); await sleep(60);
  await cdp.eval("document.querySelector('.seg[data-tab=words]')?.click()"); await sleep(60);
  await cdp.eval("document.querySelector('#paneWords .list-row')?.click()"); await sleep(70);
  // 7) 词卡例句折叠
  chk(await cdp.eval("!!document.querySelector('#studyBody details.sc-more')"), '词卡例句未折叠');
  await cdp.eval("document.querySelector('#studyStartTest').click()"); await sleep(90);
  // 8) 题目里没有 speak 口语题、没有麦克风
  chk(await cdp.eval("!document.getElementById('micBtn') && !document.querySelector('.speak-box')"), '口语跟读题未删干净');
  chk(await cdp.eval("!!document.querySelector('#lessonBody .option') || !!document.getElementById('spellInput') || !!document.getElementById('unscramblePieces')"), '删除口语题后题目缺失');

  console.log('=== 减法回归测试 ===');
  console.log('问题数:', issues.length);
  issues.forEach((x,i)=>console.log((i+1)+'. '+x));
  console.log('JS错误:', errors.length ? errors.join(' | ') : '无');
  close();
})();
