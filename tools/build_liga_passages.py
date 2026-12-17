#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把西甲其他球队真实语料(liga_keep.json 西语)+翻译(liga_translations.json 中文)合并成语篇对象。"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from corpus_gen import match_words, make_quiz
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

CAT_ID_PREFIX = {'press':'P','report':'R','news':'N','interview':'I','champions':'CH','culture':'C','stadium':'S'}

def build():
    raw = json.load(open(os.path.join(ROOT,'data','liga_keep.json'), encoding='utf-8'))
    trans = json.load(open(os.path.join(ROOT,'data','liga_translations.json'), encoding='utf-8'))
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
        n = min(len(es_paras), len(zh_paras))
        if n < 1:
            skipped.append(url); continue
        paras = []
        words_all = []
        for i in range(n):
            es, zh = es_paras[i], zh_paras[i]
            ws = match_words(es, zh)
            paras.append({'es': es, 'zh': zh, 'words': ws})
            words_all.append({'words': ws})
        cat = item['cat']
        counters[cat] = counters.get(cat, 0) + 1
        pid = f"PG-REAL3-{CAT_ID_PREFIX.get(cat,'X')}{counters[cat]:03d}"
        out.append({
            'id': pid, 'cat': cat, 'level': item.get('level','B1'),
            'club': item.get('club','综合'),
            'title': t.get('title') or item.get('title',''),
            'source': item.get('source',''),
            'url': url,
            'context': t.get('context',''),
            'paras': paras,
            'quiz': make_quiz(t.get('title',''), words_all),
            'real': True
        })
    json.dump(out, open(os.path.join(ROOT,'data','liga_passages.json'),'w',encoding='utf-8'),
              ensure_ascii=False, indent=1)
    total_paras = sum(len(p['paras']) for p in out)
    total_words = sum(len(pa['words']) for p in out for pa in p['paras'])
    print(f'生成西甲其他球队真实语篇 {len(out)} 篇 | 段落 {total_paras} | 可点词 {total_words}')
    print('分类:', json.dumps(counters, ensure_ascii=False))
    print('俱乐部:', json.dumps({c:sum(1 for p in out if p["club"]==c) for c in sorted(set(p["club"] for p in out))}, ensure_ascii=False))
    if skipped:
        print(f'跳过 {len(skipped)} 篇:', [s[-40:] for s in skipped])

if __name__ == '__main__':
    build()
