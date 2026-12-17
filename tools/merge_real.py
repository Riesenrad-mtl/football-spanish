#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把 95 篇真实语篇合并进 js/passages.js 的 PASSAGES 数组：
- 真实语篇置顶，字段加 real:true（用于 UI 显示"官网原文"徽章）
- 自编语料的误导性 source 文案改为诚实标注"教学编写"
- 保留全部语篇（保证每场景 20+ 篇）
"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def jsval(v):
    return json.dumps(v, ensure_ascii=False)

def main():
    ppath = os.path.join(ROOT, 'js', 'passages.js')
    src = open(ppath, encoding='utf-8').read()

    real = json.load(open(os.path.join(ROOT,'data','real_passages.json'), encoding='utf-8'))
    for r in real:
        r['real'] = True
        r['club'] = '皇马'

    # 生成真实语篇的 JS 字面量（每个对象一行，放进数组）
    real_block = ('  /* ===== 官网真实原文 95 篇（皇马官网抓取，附可跳转原文链接） ===== */\n'
                  + ''.join('  ' + jsval(r) + ',\n' for r in real)
                  + '  /* ===== 以下为教学编写的场景化语料（非逐字原文） ===== */\n')

    # 定位 PASSAGES 数组
    m = re.search(r'(const PASSAGES = \[\n)', src)
    if not m:
        raise SystemExit('找不到 PASSAGES 数组起点')
    insert_at = m.end()

    # 找到数组结尾：从 insert_at 之后找第一个行首 "];"
    close = re.search(r'\n\];', src[insert_at:])
    if not close:
        raise SystemExit('找不到 PASSAGES 数组结尾')
    close_abs = insert_at + close.start()

    # 处理自编语料的 source：把误导性文案改成诚实标注
    head = src[:insert_at]
    body = src[insert_at:close_abs]
    tail = src[close_abs:]

    def fix_source(mt):
        s = mt.group(1)
        # 保留"皇家马德里官网 · 日期"这类真实日期标注吗？这些其实多为编写，统一改写
        if re.search(r'·\s*\d{4}-\d{2}-\d{2}', s):
            return 'source: ' + jsval('教学编写 · 足球场景语料')
        if re.search(r'真实语境|真实表达整理|真实场景整理|真实文化整理|真实语境', s):
            return 'source: ' + jsval('教学编写 · 足球场景语料')
        return mt.group(0)

    body = re.sub(r"source: '([^']*)'", fix_source, body)
    # jsval 用双引号，替换后需注意：上面返回 'source: "..."' 是合法 JS（对象里可用双引号字符串）

    new_src = head + real_block + body + tail
    open(ppath, 'w', encoding='utf-8').write(new_src)
    print(f'合并完成：注入 {len(real)} 篇真实语篇，语料总数约 {len(real) + body.count("id: ")} 篇')

if __name__ == '__main__':
    main()
