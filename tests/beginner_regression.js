const { launch, PORT, sleep } = require('./cdp');
(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = (m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(900);
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};window.prompt=function(){return 'hola'};localStorage.removeItem('lvyin_spanish_v2');true");
  await cdp.send('Page.reload'); await sleep(800);
  const issues = [];
  const chk = (cond, msg) => { if (!cond) issues.push(msg); };

  // ===== 首页：今日主卡 + 本周足迹 =====
  chk(await cdp.eval("!!document.querySelector('#heroStart.today-card')"), '首页今日三分钟主卡缺失');
  chk(await cdp.eval("!document.querySelector('.hero-btn.primary')"), '旧的“开始学习”按钮仍残留');
  chk(await cdp.eval("document.querySelector('#todayTask').textContent.length>0"), '今日主卡任务文案为空');
  chk(await cdp.eval("document.querySelectorAll('#weekCalendar .fp-day').length===7"), '本周日历点阵不是7天');
  chk(await cdp.eval("document.querySelector('#heroStart').id==='heroStart'"), '主卡id变化导致入口失效');

  // ===== 进入语篇 =====
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()"); await sleep(80);
  await cdp.eval("document.querySelector('.seg[data-tab=passages]').click()"); await sleep(80);
  await cdp.eval("document.querySelector('#panePassages .passage-card').click()"); await sleep(150);

  // 进度条 + 预计时长
  chk(await cdp.eval("/约 \\d+ 分钟/.test(document.querySelector('#pdReadHint')||document.querySelector('#pdReadHint')?.textContent||'') || /约 \\d+ 分钟/.test(document.querySelector('#pdReadHint')?.textContent||'')"), '预计时长文案缺失');
  chk(await cdp.eval("!!document.querySelector('#pdReadFill')"), '阅读进度条缺失');

  // 点词弹层：音节 + 读单词
  await cdp.eval("document.querySelector('#pdBody .pd-word .w').click()"); await sleep(50);
  chk(await cdp.eval("!!document.querySelector('#pdBody .pd-word.open .pw-syll')"), '弹层音节拆分缺失');
  chk(await cdp.eval("!!document.querySelector('#pdBody .pd-word.open .pw-speak')"), '弹层读单词按钮缺失');
  // 点读单词：mock 语音计数
  await cdp.eval(`window.__sc=0; if(window.speechSynthesis){window.speechSynthesis.cancel=function(){};window.speechSynthesis.speak=function(){window.__sc++};window.speechSynthesis.getVoices=function(){return[]}}; true`);
  await cdp.eval("document.querySelector('#pdBody .pd-word.open .pw-speak').click()"); await sleep(50);
  chk(await cdp.eval("window.__sc===1"), '点读单词未触发朗读');

  // 只看已学词开关
  const beforeCls = await cdp.eval("document.querySelector('#pdBody').className");
  await cdp.eval("document.querySelector('#toolOnlyLearned').click()"); await sleep(50);
  chk(await cdp.eval("document.querySelector('#pdBody').classList.contains('only-learned')"), '只看已学词开关未生效');
  chk(await cdp.eval("document.querySelector('#toolOnlyLearned').textContent==='显示全部词'"), '只看已学词按钮文案未切换');
  await cdp.eval("document.querySelector('#toolOnlyLearned').click()"); await sleep(50);

  // 逐句对照
  const paraBefore = await cdp.eval("document.querySelectorAll('#pdBody .pd-para').length");
  await cdp.eval("document.querySelector('#toolSentence').click()"); await sleep(80);
  chk(await cdp.eval("document.querySelectorAll('#pdBody .pd-sentence').length>0"), '逐句对照未生成句子');
  chk(await cdp.eval("document.querySelector('#toolSentence').textContent==='返回整段'"), '逐句对照按钮文案未切换');
  chk(await cdp.eval("document.querySelectorAll('#pdBody .pd-para').length") === paraBefore, '逐句模式段落结构被破坏');
  await cdp.eval("document.querySelector('#toolSentence').click()"); await sleep(60);

  // ===== 词卡：认识/不认识 + 例句朗读 =====
  await cdp.eval("document.querySelector('#passageBack').click()"); await sleep(60);
  await cdp.eval("document.querySelector('#sceneBack').click()"); await sleep(60);
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()"); await sleep(60);
  await cdp.eval("document.querySelector('.seg[data-tab=words]').click()"); await sleep(60);
  // 进入关卡学习页：直接调用 openStudy 不可行(闭包)，用 list-row 点击进入
  const hasCard = await cdp.eval("!!document.querySelector('#paneWords .list-row')");
  if (hasCard) {
    await cdp.eval("document.querySelector('#paneWords .list-row').click()"); await sleep(80);
    chk(await cdp.eval("!!document.querySelector('#studyBody .sc-know')"), '词卡“认识”按钮缺失');
    chk(await cdp.eval("!!document.querySelector('#studyBody .sc-dontknow')"), '词卡“不认识”按钮缺失');
    chk(await cdp.eval("/读例句/.test(document.querySelector('#studyBody')?.textContent||'')"), '例句朗读按钮缺失');
    // 点“不认识”
    await cdp.eval("document.querySelector('#studyBody .sc-dontknow').click()"); await sleep(60);
    chk(await cdp.eval("document.querySelector('#studyBody .sc-dontknow').closest('.study-card').classList.contains('learned')"), '点不认识后未标记已学');
    // 进入测试看预习卡
    await cdp.eval("document.querySelector('#studyStartTest').click()"); await sleep(80);
    chk(await cdp.eval("!!document.querySelector('#lessonBody .q-prep')"), '首题新词预习卡缺失');
    chk(await cdp.eval("!!document.querySelector('#lessonBody .qp-speak')"), '预习卡发音按钮缺失');
    chk(await cdp.eval("!!document.querySelector('#lessonBody .option') || !!document.querySelector('#lessonBody #spellInput')"), '预习卡遮挡导致题目缺失');
  } else issues.push('未找到课程关卡入口');

  console.log('=== 初学者改进回归测试 ===');
  console.log('问题数:', issues.length);
  issues.forEach((x,i)=>console.log((i+1)+'. '+x));
  console.log('JS错误:', errors.length ? errors.join(' | ') : '无');
  close();
})();
