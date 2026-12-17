#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把源码（CSS + JS）内嵌进单文件 index.html，供本地/预览器直接打开。
用法：python3 build.py
"""
import os

BASE = os.path.dirname(os.path.abspath(__file__))

with open(os.path.join(BASE, 'css', 'style.css'), encoding='utf-8') as f:
    CSS = f.read()
with open(os.path.join(BASE, 'js', 'data.js'), encoding='utf-8') as f:
    DATA = f.read()
with open(os.path.join(BASE, 'js', 'passages.js'), encoding='utf-8') as f:
    PASSAGES = f.read()
with open(os.path.join(BASE, 'js', 'dict.js'), encoding='utf-8') as f:
    DICTJS = f.read()
with open(os.path.join(BASE, 'js', 'app.js'), encoding='utf-8') as f:
    APP = f.read()

HTML = '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f5f5f7">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<title>绿茵西语 · 听懂绿茵场上的西班牙语</title>
<style>
__CSS__
</style>
</head>
<body>
<div id="app">

  <!-- 毛玻璃顶栏 -->
  <header class="topbar" id="topbar">
    <div class="brand" id="brandHome">
      <span class="brand-name">绿茵西语</span>
    </div>
    <div class="top-stats">
      <button class="tstat tstat-btn" id="topLib" title="打开背诵库"><b id="topLibVal">0</b> 词 · 背诵库</button>
      <span class="tstat" title="连续学习天数">连续 <b id="statStreak">0</b> 天</span>
    </div>
  </header>

  <!-- 主页 -->
  <main class="view view-home" id="viewHome">
    <section class="hero">
      <span class="hero-eyebrow"><span class="dash"></span>FÚTBOL · ESPAÑOL</span>
      <h1>听懂绿茵场上的<br>西班牙语</h1>
      <p>从球场术语到赛后采访，跟着皇马、巴萨、马竞的真实语料，一步步听懂你热爱的比赛。</p>
      <button class="today-card" id="heroStart">
        <span class="tc-eyebrow">今日三分钟</span>
        <span class="tc-task" id="todayTask">今天：先复习到期的词</span>
        <span class="tc-go"><span id="todayGo">开始今天的 3 分钟</span> <span class="tc-arrow">→</span></span>
      </button>
    </section>

    <section class="section fav-section">
      <div class="fav-head"><span class="fav-label">我支持哪支球队</span><span class="fav-sub" id="favHint">选一支，语篇优先给你看主队，界面也换成队服色</span></div>
      <div class="fav-row" id="favRow"></div>
      <div class="fav-crest-box" id="favCrestBox" hidden></div>
    </section>

    <section class="section">
      <div class="section-head"><h2>本周足迹</h2><span class="sub" id="weekSub">坚持就是胜利</span></div>
      <div class="footprint-card">
        <div class="fp-numbers">
          <div class="fp-num"><b id="weekWords">0</b><span>本周新学词</span></div>
          <div class="fp-num"><b id="weekPassages">0</b><span>本周精读篇</span></div>
          <div class="fp-num"><b id="weekDays">0</b><span>本周学习天</span></div>
        </div>
        <div class="fp-calendar" id="weekCalendar"></div>
      </div>
    </section>

    <section class="section">
      <div class="section-head"><h2>十三场景</h2><span class="sub">攒词 → 读真实语篇 → 入背诵</span></div>
      <div class="scene-grid" id="sceneGrid"></div>
    </section>

    <div class="footer-note">
      <span>绿茵西语 · 进度保存在本机浏览器</span>
      <span class="footer-links">
        <button class="link-btn" id="transferBtn">数据转移</button>
        <button class="link-btn" id="resetBtn">重置进度</button>
      </span>
    </div>
  </main>

  <!-- 场景详情 -->
  <main class="view view-scene hidden" id="viewScene">
    <div class="scene-hero">
      <div class="back-row"><button class="back-btn" id="sceneBack">返回</button></div>
      <div class="scene-title-row">
        <div class="scene-title-text"><h1 id="sceneTitle">场景</h1><div class="s" id="sceneSub"></div></div>
      </div>
      <p class="scene-desc" id="sceneDesc"></p>
    </div>
    <div class="segmented">
      <button class="seg active" data-tab="words">核心词汇</button>
      <button class="seg" data-tab="passages">真实语篇</button>
    </div>
    <div class="pane" id="paneWords"></div>
    <div class="pane hidden" id="panePassages"></div>
  </main>

  <!-- 语篇阅读器 -->
  <main class="view view-passage hidden" id="viewPassage">
    <div class="pd-topbar">
      <button class="back-btn" id="passageBack">返回</button>
      <span class="pd-club-tag" id="pdClubTag">综合</span>
    </div>
    <h1 class="pd-title" id="pdTitle"></h1>
    <div class="pd-meta">
      <span class="pd-chip" id="pdLevel"></span>
      <span class="pd-chip" id="pdParas"></span>
      <span class="pd-chip" id="pdWords"></span>
      <a class="pd-srclink" id="pdSourceLink" target="_blank" rel="noopener">查看原文</a>
    </div>
    <div class="pd-context" id="pdContext"></div>
    <div class="pd-readbar">
      <div class="pd-readbar-top"><span id="pdReadHint">全文约 2 分钟</span><span id="pdReadPct">0%</span></div>
      <div class="pd-readbar-track"><div class="pd-readbar-fill" id="pdReadFill"></div></div>
    </div>
    <div class="pd-toolbar">
      <button class="tool-btn" id="toolZh">隐藏中文</button>
      <button class="tool-btn" id="toolOnlyLearned">只看已学词</button>
      <button class="tool-btn" id="toolSentence">逐句对照</button>
    </div>
    <div class="pd-paras" id="pdBody"></div>
    <div class="pd-wordbank" id="pdWordbank"></div>
    <div class="pd-quiz" id="pdQuiz"></div>
    <div class="pd-done-wrap"><button class="btn-primary wide" id="pdDone">完成精读</button></div>
    <p style="text-align:center;font-size:12px;color:#a1a1a6;margin-top:14px;" id="pdSource"></p>
  </main>

  <!-- 背诵库（查看所有已加入的词） -->
  <main class="view view-library hidden" id="viewLibrary">
    <div class="study-header">
      <button class="back-btn" id="libraryBack">返回</button>
    </div>
    <div class="study-intro">
      <h1>我的背诵库</h1>
      <p id="librarySub">这里是你加入的所有词，按加入顺序排列。</p>
    </div>
    <div class="library-toolbar">
      <button class="tool-btn" id="libraryReview">开始复习这些词</button>
      <button class="tool-btn" id="libraryAdd">手动添加单词</button>
    </div>
    <div id="libraryBody"></div>
  </main>

  <!-- 关卡学习（先学词卡，再测试） -->
  <main class="view view-study hidden" id="viewStudy">
    <div class="study-header">
      <button class="back-btn" id="studyBack">返回</button>
    </div>
    <div class="study-intro">
      <h1 id="studyTitle">关卡学习</h1>
      <p id="studySub">先看一遍词卡，再去做题巩固。</p>
    </div>
    <div id="studyBody"></div>
    <div class="study-footer">
      <button class="btn-primary wide" id="studyStartTest">开始测试 →</button>
    </div>
  </main>

  <!-- 练习 -->
  <main class="view view-lesson hidden" id="viewLesson">
    <div class="lesson-header">
      <button class="text-btn" id="closeLesson" title="退出练习">退出</button>
      <div class="lesson-progress-track"><div class="lesson-progress-fill" id="lessonProgressFill"></div></div>
    </div>
    <div class="lesson-title" id="lessonTitle">关卡</div>
    <div class="lesson-body" id="lessonBody"></div>
    <div class="lesson-footer"><button class="check-btn disabled" id="checkBtn">检查</button></div>
  </main>

  <!-- 结果 -->
  <div class="overlay hidden" id="resultOverlay">
    <div class="result-card">
      <div class="result-medal" id="resultMedal">优秀</div>
      <h2 id="resultTitle">关卡完成！</h2>
      <p class="result-sub" id="resultSub"></p>
      <div class="result-stats">
        <div><div class="result-stat-val" id="resultCorrect">0</div><div class="result-stat-label">答对</div></div>
      </div>
      <button class="btn-primary wide" id="resultBack">返回</button>
    </div>
  </div>

  <!-- 数据转移 -->
  <div class="overlay hidden" id="transferOverlay">
    <div class="transfer-card">
      <h2>转移学习数据</h2>
      <p class="transfer-desc">进度只保存在这台设备的浏览器里。换设备时，在旧设备复制下面的转移码，发给自己，再到新设备粘贴导入即可。转移码包含你的全部记忆进度、背诵词和足迹，不会上传到任何服务器。</p>
      <div class="transfer-section">
        <div class="transfer-label">第一步 · 在旧设备复制转移码</div>
        <textarea class="transfer-area" id="transferOut" readonly spellcheck="false"></textarea>
        <button class="tbtn primary" id="transferCopy">复制转移码</button>
      </div>
      <div class="transfer-divider"></div>
      <div class="transfer-section">
        <div class="transfer-label">第二步 · 在新设备粘贴导入</div>
        <textarea class="transfer-area" id="transferIn" placeholder="把复制的转移码粘贴到这里…" spellcheck="false"></textarea>
        <button class="tbtn ghost" id="transferImport">导入并覆盖当前进度</button>
      </div>
      <button class="transfer-close" id="transferClose">关闭</button>
    </div>
  </div>

</div>

<script>
__DATA__
</script>
<script>
__PASSAGES__
</script>
<script>
__DICT__
</script>
<script>
__APP__
</script>
</body>
</html>
'''

# 图标已全部移除，占位符置空以防万一
ICONS = {
    '__ICON_FLAME__': '', '__ICON_STAR__': '', '__ICON_CHEV__': '',
    '__ICON_BACK__': '', '__ICON_LINK__': '', '__ICON_SPEAK__': '',
}

out = HTML.replace('__CSS__', CSS).replace('__DATA__', DATA).replace('__PASSAGES__', PASSAGES).replace('__DICT__', DICTJS).replace('__APP__', APP)
for k, v in ICONS.items():
    out = out.replace(k, v)

with open(os.path.join(BASE, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(out)

print('index.html 已生成，字节数：', len(out.encode('utf-8')))
