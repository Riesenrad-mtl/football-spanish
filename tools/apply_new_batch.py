#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 batch 文件（键为 idx 字符串，值为 {title,context,paras}）合并进 new_translations.json（键为 url）。"""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
keep = json.load(open(os.path.join(ROOT,'data','new_keep.json'), encoding='utf-8'))
trans_path = os.path.join(ROOT,'data','new_translations.json')
trans = json.load(open(trans_path, encoding='utf-8')) if os.path.exists(trans_path) else {}
batch_path = sys.argv[1]
batch = json.load(open(batch_path, encoding='utf-8'))
for idx_str, val in batch.items():
    idx = int(idx_str)
    url = keep[idx]['url']
    trans[url] = val
json.dump(trans, open(trans_path,'w',encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'应用 {len(batch)} 篇 -> 累计 {len(trans)} 篇翻译')
