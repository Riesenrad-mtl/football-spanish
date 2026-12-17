/* 深度交互测试：遍历所有场景/语篇/交互，收集异常 */
const { launch, PORT, sleep } = require('./cdp');

(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = (m) => {
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      errors.push('EXC: ' + (d.exception?.description || d.text));
    }
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      errors.push('CONSOLE: ' + m.params.args.map(a => a.value || a.description).join(' '));
    }
  };
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(1000);
  // 覆盖阻塞式对话框，避免测试卡死
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};true");

  const issues = [];
  const ok = (cond, msg) => { if (!cond) issues.push(msg); };

  // 清空进度
  await cdp.eval("localStorage.removeItem('lvyin_spanish_v2')");
  await cdp.send('Page.reload'); await sleep(900);
  // reload 后重新覆盖阻塞式对话框
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};true");

  console.error("[阶段1] 遍历场景");
  // 1. 遍历9个场景
  const sceneCount = await cdp.eval("document.querySelectorAll('#sceneGrid .scene-card').length");
  ok(sceneCount === 13, '场景数量应为13，实际' + sceneCount);
  for (let i = 0; i < sceneCount; i++) {
    await cdp.eval(`document.querySelectorAll('#sceneGrid .scene-card')[${i}].click()`);
    await sleep(120);
    const st = await cdp.eval(`document.getElementById('sceneTitle').textContent`);
    ok(!!st && st !== '场景', '场景' + i + '标题为空');
    const rows = await cdp.eval("document.querySelectorAll('#paneWords .list-row').length");
    const chips = await cdp.eval("document.querySelectorAll('#paneWords .word-chip').length");
    ok(rows > 0 || chips > 0, '场景[' + st + ']词汇与语篇词都为空');
    // 语篇 tab
    await cdp.eval("document.querySelector('.seg[data-tab=passages]').click()");
    await sleep(100);
    const pcount = await cdp.eval("document.querySelectorAll('#panePassages .passage-card').length");
    if (pcount > 0) {
      await cdp.eval("document.querySelectorAll('#panePassages .passage-card')[0].click()");
      await sleep(150);
      const paras = await cdp.eval("document.querySelectorAll('#pdBody .pd-para').length");
      ok(paras > 0, '场景[' + st + ']语篇段落为0');
      // 点词弹层
      const pw = await cdp.eval("document.querySelectorAll('#pdBody .pd-word .w').length");
      if (pw > 0) {
        await cdp.eval("document.querySelector('#pdBody .pd-word .w').click()");
        await sleep(80);
        const popOpen = await cdp.eval("document.querySelector('#pdBody .pd-word').classList.contains('open')");
        ok(popOpen, '场景[' + st + ']点词弹层未打开');
        // 加入背诵（现在支持取消，断言状态发生切换而非一定变 added）
        const wasAdded = await cdp.eval("document.querySelector('#pdBody .pd-word .pw-add').classList.contains('added')");
        await cdp.eval("document.querySelector('#pdBody .pd-word .pw-add').click()");
        await sleep(80);
        const nowAdded = await cdp.eval("document.querySelector('#pdBody .pd-word .pw-add').classList.contains('added')");
        ok(wasAdded !== nowAdded, '场景[' + st + ']加入/取消背诵未生效');
      } else ok(false, '场景[' + st + ']无可点词');
      // 理解题
      const qc = await cdp.eval("document.querySelectorAll('#pdQuiz .quiz-card').length");
      if (qc > 0) {
        await cdp.eval("document.querySelector('#pdQuiz .quiz-opt').click()");
        await sleep(80);
        const locked = await cdp.eval("document.querySelector('#pdQuiz .quiz-card').dataset.done");
        ok(locked === '1', '场景[' + st + ']理解题未锁定');
      }
      // 中文切换
      await cdp.eval("document.getElementById('toolZh').click()");
      await sleep(80);
      const hideZh = await cdp.eval("document.querySelector('#pdBody .pd-para').classList.contains('hide-zh')");
      ok(hideZh, '场景[' + st + ']隐藏中文未生效');
      // 完成精读
      await cdp.eval("document.getElementById('pdDone').click()");
      await sleep(80);
      const doneTxt = await cdp.eval("document.getElementById('pdDone').textContent");
      ok(doneTxt.indexOf('已完成') >= 0, '场景[' + st + ']完成精读状态未更新');
      // 返回
      await cdp.eval("document.getElementById('passageBack').click()");
      await sleep(100);
      await cdp.eval("document.querySelector('.seg[data-tab=words]').click()");
      await sleep(80);
    }
    await cdp.eval("document.getElementById('sceneBack').click()");
    await sleep(100);
  }

  console.error("[阶段2] 通关关卡");
  // 2. 通关一个关卡（所有题型逐一验证渲染）
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()");
  await sleep(120);
  await cdp.eval("document.querySelector('#paneWords .list-row').click()");
  await sleep(120);
  // 新版：点关卡先进入词卡学习页，需点“开始测试”才进练习
  const studyShown = await cdp.eval("!document.getElementById('viewStudy').classList.contains('hidden')");
  if (studyShown) { await cdp.eval("document.getElementById('studyStartTest').click()"); await sleep(120); }
  let steps = await cdp.eval("document.getElementById('lessonTitle').textContent");
  ok(steps.indexOf('1/') > 0, '练习页未进入: ' + steps);
  // 逐题作答
  const qCount = await cdp.eval("(function(){let n=0;return n})()"); // placehold
  let guard = 0;
  while (guard++ < 60) {
    const inLesson = await cdp.eval("!document.getElementById('viewLesson').classList.contains('hidden')");
    if (!inLesson) break;
    const overlayVisible = await cdp.eval("!document.getElementById('resultOverlay').classList.contains('hidden')");
    if (overlayVisible) break;
    // 根据题型作答
    const type = await cdp.eval("(function(){var b=document.querySelector('.q-badge');return b?b.textContent:''})()");
    // 选择第一个选项
    const hasOpts = await cdp.eval("document.querySelectorAll('.option').length>0");
    if (hasOpts) {
      await cdp.eval("document.querySelector('.option').click()");
      await cdp.eval("document.getElementById('checkBtn').click()");
    } else {
      const hasInput = await cdp.eval("!!document.getElementById('spellInput')");
      if (hasInput) {
        await cdp.eval("document.getElementById('spellInput').value='test'");
        await cdp.eval("document.getElementById('spellInput').dispatchEvent(new Event('input',{bubbles:true}))");
        await cdp.eval("document.getElementById('checkBtn').click()");
      } else {
        const hasPiece = await cdp.eval("document.querySelectorAll('#unscramblePieces .piece:not([hidden])').length>0");
        if (hasPiece) {
          await cdp.eval("document.querySelector('#unscramblePieces .piece:not([hidden])').click()");
          await cdp.eval("document.getElementById('checkBtn').click()");
        } else {
          // speak 类型 -> 跳过
          await cdp.eval("document.getElementById('checkBtn').click()");
        }
      }
    }
    await sleep(60);
    // 继续
    const isContinue = await cdp.eval("document.getElementById('checkBtn').textContent.indexOf('继续')>=0");
    if (isContinue) { await cdp.eval("document.getElementById('checkBtn').click()"); await sleep(60); }
  }
  const overlayVisible = await cdp.eval("!document.getElementById('resultOverlay').classList.contains('hidden')");
  ok(overlayVisible, '关卡完成后结果弹层未出现');
  const resultShown = await cdp.eval("!!document.getElementById('resultCorrect') && document.getElementById('resultCorrect').textContent.indexOf('/') > 0");
  ok(resultShown, '结果统计未显示');
  await cdp.eval("document.getElementById('resultBack').click()");
  await sleep(120);

  console.error("[阶段3] 复习错词");
  // 3. 每日复习 / 错词本（有数据后）
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()"); await sleep(80);
  await cdp.eval("document.getElementById('sceneBack').click()"); await sleep(100);
  // 复习入口已迁到页脚「背诵库」→库内「开始复习这些词」
  await cdp.eval("document.getElementById('topLib').click()"); await sleep(100);
  const reviewEntered = await cdp.eval("!!document.getElementById('libraryReview')");
  ok(reviewEntered, '复习入口（背诵库）无响应');
  await cdp.eval("document.getElementById('libraryReview').click()"); await sleep(120);
  const inLesson = await cdp.eval("!document.getElementById('viewLesson').classList.contains('hidden') || document.querySelector('.toast.show')");
  ok(inLesson, '复习未进入练习');
  await cdp.eval("document.getElementById('closeLesson').click()"); await sleep(100);

  console.error("[阶段4] 重置");
  // 4. 重置
  await cdp.eval("document.getElementById('resetBtn').click()"); await sleep(150);
  const afterReset = await cdp.eval("localStorage.getItem('lvyin_spanish_v2')");
  ok(afterReset !== null && Object.keys(JSON.parse(afterReset).learned || {}).length === 0, '重置后进度未清零');

  console.log('=== 深度测试：发现的问题 ===');
  console.log('问题数:', issues.length);
  issues.forEach((x, i) => console.log((i + 1) + '. ' + x));
  console.log('\n=== JS 错误 ===');
  console.log(errors.length ? errors.join('\n') : '无');
  close();
})().catch(e => { console.error('测试崩溃:', e); process.exit(1); });
