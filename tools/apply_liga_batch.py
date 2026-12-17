#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""按 idx 回填西甲其他球队语料翻译 -> liga_translations.json(按url键)。
用法: python3 apply_liga_batch.py data/lbatch1.json
批次文件格式: {"0":{"title":..,"context":..,"paras":["中1","中2",..]}, ...}
"""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
keep = json.load(open(os.path.join(ROOT, 'data', 'liga_keep.json'), encoding='utf-8'))
tpath = os.path.join(ROOT, 'data', 'liga_translations.json')
trans = json.load(open(tpath, encoding='utf-8')) if os.path.exists(tpath) else {}
batch = json.load(open(os.path.join(ROOT, sys.argv[1]), encoding='utf-8'))
for idx, val in batch.items():
    item = keep[int(idx)]
    url = item['url']
    trans[url] = {
        'title': val.get('title', ''),
        'context': val.get('context', ''),
        'paras': val.get('paras', []),
    }
json.dump(trans, open(tpath, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'已回填 {len(batch)} 篇，累计 {len(trans)}/{len(keep)}')
# 校验段落对齐
bad = []
for x in keep:
    if x['url'] in trans:
        z = trans[x['url']]['paras']
        if len(z) != len(x['paras']):
            bad.append((x['_idx'], len(x['paras']), len(z)))
if bad:
    print('段落数不匹配:', bad)
