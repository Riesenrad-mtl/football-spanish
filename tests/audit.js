/* 全量审计：遍历所有语篇，验证高亮覆盖、数据一致性、交互完整 */
const { launch, PORT, sleep } = require('./cdp');

(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = (m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console.error: ' + m.params.args.map(a => a.value || a.description).join(' '));
  };
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(900);
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};localStorage.removeItem('lvyin_spanish_v2');true");
  await cdp.send('Page.reload'); await sleep(800);
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};true");

  const issues = [];
  let n = 0;
  const add = (m) => issues.push((++n) + '. ' + m);

  // 拿到所有语篇 id 和它们的期望词数
  const pdata = await cdp.eval("PASSAGES.map(p=>({id:p.id, title:p.title, words:p.paras.reduce((s,x)=>s+x.words.length,0), paras:p.paras.length, cat:p.cat, club:p.club||'综合'}))");

  // 通过场景逐个进入每篇语篇，检查高亮数
  const sceneIds = await cdp.eval("SCENES.map(s=>s.id)");
  const visited = {};
  for (const sid of sceneIds) {
    await cdp.eval(`openSceneById_forTest('${sid}')`).catch(() => {});
    // 用点击方式进入场景
    const idx = sceneIds.indexOf(sid);
    await cdp.eval(`document.querySelectorAll('#sceneGrid .scene-card')[${idx}].click()`);
    await sleep(60);
    await cdp.eval(`document.querySelector('.seg[data-tab=passages]').click()`);
    await sleep(60);
    const cards = await cdp.eval("Array.from(document.querySelectorAll('#panePassages .passage-card')).map(b=>b.dataset.passage)");
    for (const pid of cards) {
      if (visited[pid]) continue;
      visited[pid] = true;
      await cdp.eval(`openPassageById_forTest('${pid}')`).catch(async () => {
        // 通过点击卡片
        await cdp.eval(`(function(){var b=document.querySelector('#panePassages .passage-card[data-passage="${pid}"]');if(b)b.click()})()`);
      });
      await sleep(60);
      const inView = await cdp.eval("!document.getElementById('viewPassage').classList.contains('hidden')");
      if (!inView) { add(pid + ' 无法进入语篇视图'); continue; }
      const highlighted = await cdp.eval("document.querySelectorAll('#pdBody .pd-word').length");
      const metaWords = await cdp.eval("parseInt(document.getElementById('pdWords').textContent)");
      const exp = pdata.find(p => p.id === pid);
      if (exp) {
        // 期望词数按规范化去重计算（词表与正文高亮均按 keyOfWord 去重）
        const uniqN = await cdp.eval(`(function(){var p=PASSAGES.find(x=>x.id==='${pid}');var s={};var n=w=>String(w||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[¿?¡!.,;:]/g,'').replace(/\\s+/g,' ').trim();p.paras.forEach(pa=>pa.words.forEach(w=>s[n(w.w)]=1));return Object.keys(s).length})()`);
        if (highlighted < uniqN - 1) add(pid + ' 正文高亮 ' + highlighted + '/' + uniqN + '（明显少于去重词数）');
        const quizN = await cdp.eval("document.querySelectorAll('#pdQuiz .quiz-card').length");
        const expQuiz = await cdp.eval(`(function(){var p=PASSAGES.find(x=>x.id==='${pid}');return p.quiz?p.quiz.length:0})()`);
        if (quizN !== expQuiz) add(pid + ' 理解题数 ' + quizN + '/' + expQuiz);
        const bankN = await cdp.eval("document.querySelectorAll('#pdWordbank .word-chip').length");
        if (bankN !== uniqN) add(pid + ' 词表数 ' + bankN + '/' + uniqN);
      }
      // 返回场景
      await cdp.eval("document.getElementById('passageBack').click()");
      await sleep(50);
      await cdp.eval(`document.querySelectorAll('#sceneGrid .scene-card')[${idx}].click()`);
      await sleep(50);
      await cdp.eval(`document.querySelector('.seg[data-tab=passages]').click()`);
      await sleep(50);
    }
    await cdp.eval("document.getElementById('sceneBack').click()");
    await sleep(50);
  }
  add('---以上为语篇审计---');
  // 删掉分隔占位
  issues.pop(); n--;

  console.log('=== 全量审计问题数:', issues.length, '===');
  issues.forEach(x => console.log(x));
  console.log('\n=== 覆盖语篇数:', Object.keys(visited).length, '/', pdata.length, '===');
  console.log('=== JS 错误:', errors.length ? errors.join(' | ') : '无', '===');
  close();
})().catch(e => { console.error('测试崩溃:', e); process.exit(1); });
