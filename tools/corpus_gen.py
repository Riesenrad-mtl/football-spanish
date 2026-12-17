#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
语料生成器：把紧凑的双语段落数据展开成 passages.js 的语篇对象。
输入：data/corpus_raw.json  —— [{cat,club,level,title,source,url,context,paras:[[es,zh],...]}]
处理：从每段西语原文自动匹配 613 词足球词库 -> words(w/m/form)，自动生成理解题。
输出：data/corpus_generated.json —— 语篇对象数组，由 build.py 合并进单文件。
"""
import json, re, os, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def norm(s):
    s = s.lower().strip()
    s = ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')
    return s

def load_dict():
    d = json.load(open('/tmp/dict.json', encoding='utf-8'))
    # 只保留长度>=3的词，避免太短误匹配
    return {norm(k): v for k, v in d.items() if len(k) >= 3}

DICT = load_dict()

# 西语动词常见变位词尾，用于从词典原形推断正文里的实际形式
VERB_ENDINGS = ['ó','o','é','e','a','an','as','amos','aron','ando','ado','ido','iendo','ando','ó','aron']

def match_words(es, zh):
    """在一段西语原文里匹配词库词，返回 [{w,m,form}]。
    只保留正文里真实存在的形式（精确匹配或重音不敏感匹配），确保每个词都能高亮。"""
    # 建立"重音不敏感 -> 原文片段"映射，保留正文真实词形
    token_spans = []
    for m in re.finditer(r"[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+", es):
        token_spans.append((norm(m.group()), m.group()))
    es_norm = norm(es)
    found = {}
    # 按词库词长度降序，优先长词/短语
    for w_norm in sorted(DICT.keys(), key=len, reverse=True):
        m = DICT[w_norm]
        exact = None
        if ' ' in w_norm:
            # 短语：在规范化正文里查找，取原文对应片段
            idx = es_norm.find(w_norm)
            if idx >= 0:
                exact = es[idx:idx + len(w_norm)]
        else:
            # 单词：在正文词列表里找完全相同的规范化形式
            for nt, raw in token_spans:
                if nt == w_norm:
                    exact = raw
                    break
        if exact:
            key = norm(exact)
            if key not in found:
                found[key] = {'w': w_norm, 'm': m, 'form': [exact]}
    # 每段最多保留 14 个词
    return list(found.values())[:14]

def make_quiz(title, words_all):
    """自动生成2道理解题：词义题 + 判断题。"""
    qs = []
    # 词义题：挑一个释义明确的词
    cand = [w for p in words_all for w in p['words'] if w['m'] and len(w['m']) > 2]
    if cand:
        w = cand[len(cand)//2]
        correct = w['m']
        # 造2个干扰项（从其他词释义里取）
        others = [x['m'] for x in cand if x['m'] != correct][:2]
        while len(others) < 2:
            others.append('表示惊讶的语气')
        opts = [correct] + others[:2]
        # 洗牌
        import random
        random.seed(hash(w['w']) & 0xffff)
        idx = list(range(3)); random.shuffle(idx)
        shuffled = [opts[i] for i in idx]
        ans = shuffled.index(correct)
        qs.append({'q': '文中「' + w['w'] + '」是什么意思？', 'options': shuffled, 'answer': ans,
                   'explain': w['w'] + ' = ' + correct})
    qs.append({'q': '这篇文章主要讲什么？', 'options': ['足球相关的内容', '做饭的步骤', '天气预报'], 'answer': 0,
               'explain': '本文是足球场景的西语阅读语料。'})
    return qs

def build():
    # 支持多个批次文件：corpus_raw*.json
    raw = []
    import glob
    for raw_path in sorted(glob.glob(os.path.join(ROOT, 'data', 'corpus_raw*.json'))):
        part = json.load(open(raw_path, encoding='utf-8'))
        raw.extend(part)
    out = []
    for i, item in enumerate(raw):
        paras = []
        words_all = []
        for es, zh in item['paras']:
            ws = match_words(es, zh)
            words_all.append({'words': ws})
            paras.append({'es': es, 'zh': zh, 'words': ws})
        pid = item.get('id') or ('PG-X%d' % (i + 1))
        out.append({
            'id': pid, 'cat': item['cat'], 'level': item.get('level', 'B1'),
            'title': item['title'], 'source': item.get('source', '足球场景阅读语料'),
            'url': item.get('url', ''), 'club': item.get('club', '综合'),
            'context': item.get('context', ''), 'paras': paras,
            'quiz': make_quiz(item['title'], words_all)
        })
    out_path = os.path.join(ROOT, 'data', 'corpus_generated.json')
    json.dump(out, open(out_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    total_words = sum(len(p['words']) for x in out for p in x['paras'])
    total_paras = sum(len(x['paras']) for x in out)
    print('生成语篇:', len(out), '| 段落:', total_paras, '| 可点词:', total_words)

if __name__ == '__main__':
    build()
