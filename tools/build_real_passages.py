#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把抓取的真实语料(real_raw.json 西语) + 人工翻译(translations.json 中文) 合并成语篇对象。
translations.json 格式: { "<url>": {"title": "中文标题", "context": "中文场景说明", "paras": ["段1中文","段2中文",...]} }
输出: data/real_passages.json —— 语篇对象数组，结构同 passages.js 里的 PASSAGE。
"""
import json, os, sys, re, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from corpus_gen import match_words, make_quiz

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def norm(s):
    s = s.lower().strip()
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')

CAT_ID_PREFIX = {
    'press':'P', 'report':'R', 'news':'N', 'interview':'I',
    'champions':'CH', 'culture':'C', 'stadium':'S',
}

def build():
    raw = json.load(open(os.path.join(ROOT,'data','real_keep.json'), encoding='utf-8'))
    trans = json.load(open(os.path.join(ROOT,'data','translations.json'), encoding='utf-8'))
    out = []
    counters = {}
    skipped = []
    for item in raw:
        url = item['url']
        t = trans.get(url)
        if not t:
            skipped.append(url); continue
        es_paras = item['paras']
        zh_paras = t.get('paras', [])
        # 段落数不匹配则按最小对齐
        n = min(len(es_paras), len(zh_paras))
        if n < 1:
            skipped.append(url); continue
        paras = []
        words_all = []
        for i in range(n):
            es, zh = es_paras[i], zh_paras[i]
            ws = match_words(es, zh)
            words_all.append({'words': ws})
            paras.append({'es': es, 'zh': zh, 'words': ws})
        cat = item['cat']
        counters[cat] = counters.get(cat, 0) + 1
        pid = f"PG-REAL-{CAT_ID_PREFIX.get(cat,'X')}{counters[cat]:03d}"
        out.append({
            'id': pid, 'cat': cat, 'level': item.get('level','B1'),
            'club': item.get('club','皇马'),
            'title': t.get('title') or item.get('title',''),
            'source': item.get('source',''),
            'url': url,
            'context': t.get('context',''),
            'paras': paras,
            'quiz': make_quiz(t.get('title',''), words_all)
        })
    json.dump(out, open(os.path.join(ROOT,'data','real_passages.json'),'w',encoding='utf-8'),
              ensure_ascii=False, indent=1)
    total_paras = sum(len(p['paras']) for p in out)
    total_words = sum(len(pa['words']) for p in out for pa in p['paras'])
    print(f'生成真实语篇 {len(out)} 篇 | 段落 {total_paras} | 可点词 {total_words}')
    print('分类:', json.dumps(counters, ensure_ascii=False))
    if skipped:
        print(f'跳过(无翻译) {len(skipped)} 篇')
        for u in skipped[:10]: print('  ', u)

if __name__ == '__main__':
    build()
