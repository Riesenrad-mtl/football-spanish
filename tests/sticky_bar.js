const { launch, PORT, sleep } = require('./cdp');
(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = (m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  // 模拟手机视口（复现用户真实场景：屏幕矮、滚动空间大）
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 700, deviceScaleFactor: 2, mobile: true });
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(900);
  await cdp.eval("localStorage.removeItem('lvyin_spanish_v2');true");
  await cdp.send('Page.reload'); await sleep(800);
  const issues = [];
  const chk = (cond, msg) => { if (!cond) issues.push(msg); };

  // 进入语篇
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()"); await sleep(70);
  await cdp.eval("document.querySelector('.seg[data-tab=passages]').click()"); await sleep(70);
  // 选一篇较长的语篇（第4段以上），确保可滚动
  await cdp.eval("document.querySelectorAll('#panePassages .passage-card')[0].click()"); await sleep(150);

  // 1) 进度条是 sticky
  const pos = await cdp.eval("getComputedStyle(document.querySelector('.pd-readbar')).position");
  chk(pos === 'sticky', '进度条position不是sticky, 实际=' + pos);

  // 2) 滚到页面底部，进度条顶部应吸在视口顶部附近（<=2px），且百分比可见、>0%
  await cdp.eval("window.scrollTo(0, document.body.scrollHeight)"); await sleep(400);
  const top = await cdp.eval("Math.round(document.querySelector('.pd-readbar').getBoundingClientRect().top)");
  chk(top >= -2 && top <= 2, '滚动后进度条未吸顶, top=' + top);
  const pct = await cdp.eval("document.querySelector('#pdReadPct').textContent");
  chk(parseInt(pct) >= 90, '滚到底部百分比应>=90%, 实际=' + pct);
  const stuck = await cdp.eval("document.querySelector('.pd-readbar').classList.contains('stuck')");
  chk(stuck, '吸顶后未加stuck状态（分隔线不显示）');
  // 3) 进度条仍在视口内可见
  const visible = await cdp.eval("(function(){var r=document.querySelector('.pd-readbar').getBoundingClientRect();return r.top>=0 && r.bottom<=window.innerHeight})()");
  chk(visible, '滚动后进度条不在视口可见范围');

  console.log('=== 进度条吸顶回归测试 ===');
  console.log('问题数:', issues.length);
  issues.forEach((x,i)=>console.log((i+1)+'. '+x));
  console.log('吸顶位置 top=' + top + 'px | 底部百分比=' + pct);
  console.log('JS错误:', errors.length ? errors.join(' | ') : '无');
  close();
})();
