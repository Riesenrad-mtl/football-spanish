/* 冒烟测试：验证页面加载与核心渲染 */
const { launch, PORT, sleep } = require('./cdp');

(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = (m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text + ' :: ' + (m.params.exceptionDetails.exception?.description || ''));
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console.error: ' + m.params.args.map(a => a.value || a.description).join(' '));
  };
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(1200);

  const results = {};
  results.title = await cdp.eval('document.title');
  results.bodyActive = await cdp.eval("document.body.classList.contains('js-active')");
  results.scenes = await cdp.eval("document.querySelectorAll('#sceneGrid .scene-card').length");
  results.quickCards = await cdp.eval("document.querySelectorAll('.quick-card').length");
  results.heroVisible = await cdp.eval("!document.getElementById('viewHome').classList.contains('hidden')");
  results.todayCard = await cdp.eval("!!document.querySelector('#heroStart.today-card')");
  results.weekDays = await cdp.eval("document.querySelectorAll('#weekCalendar .fp-day').length");

  // 进入第一个场景
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()");
  await sleep(300);
  results.sceneVisible = await cdp.eval("!document.getElementById('viewScene').classList.contains('hidden')");
  results.sceneTitle = await cdp.eval("document.getElementById('sceneTitle').textContent");
  results.sceneWords = await cdp.eval("document.querySelectorAll('#paneWords .list-row').length");

  // 切到语篇 tab
  await cdp.eval("document.querySelector('.seg[data-tab=passages]').click()");
  await sleep(200);
  results.passageCards = await cdp.eval("document.querySelectorAll('#panePassages .passage-card').length");

  // 进入第一篇语篇
  if (results.passageCards > 0) {
    await cdp.eval("document.querySelector('#panePassages .passage-card').click()");
    await sleep(300);
    results.passageVisible = await cdp.eval("!document.getElementById('viewPassage').classList.contains('hidden')");
    results.paras = await cdp.eval("document.querySelectorAll('#pdBody .pd-para').length");
    results.pointWords = await cdp.eval("document.querySelectorAll('#pdBody .pd-word').length");
    results.quizCards = await cdp.eval("document.querySelectorAll('#pdQuiz .quiz-card').length");
    results.wordbankChips = await cdp.eval("document.querySelectorAll('#pdWordbank .word-chip').length");
  }

  console.log('=== 冒烟测试结果 ===');
  console.log(JSON.stringify(results, null, 2));
  console.log('=== JS 错误 ===');
  console.log(errors.length ? errors.join('\n') : '无');
  close();
})().catch(e => { console.error('测试崩溃:', e); process.exit(1); });
