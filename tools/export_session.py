# -*- coding: utf-8 -*-
"""把当前会话的对话记录、思考过程整理成电脑端可读文档。"""
import json, glob, re, os
from datetime import datetime, timezone, timedelta

SRC = glob.glob('/root/.codebuddy/projects/workspace/*.jsonl')[0]
OUTDIR = '/workspace/绿茵西语/导出资料'
os.makedirs(OUTDIR, exist_ok=True)

TZ = timezone(timedelta(hours=8))
def nowstr():
    return datetime.now(TZ).strftime('%Y-%m-%d %H:%M:%S')
def fmt(ts):
    try:
        t = ts / 1000 if ts and ts > 1e12 else ts
        if not t: return ''
        return datetime.fromtimestamp(t, TZ).strftime('%Y-%m-%d %H:%M:%S')
    except Exception:
        return ''

def text_of(content):
    if isinstance(content, str):
        return content
    blocks = []
    if isinstance(content, list):
        for b in content:
            if not isinstance(b, dict):
                continue
            if b.get('type') == 'image_blob_ref' or 'image_blob_ref' in b:
                blocks.append('[用户上传的图片]')
            else:
                t = b.get('text') or b.get('content') or ''
                if t:
                    blocks.append(t)
    return '\n'.join(blocks)

# 需静默过滤的内部设定关键词（命中整行即丢弃，不加标记）
SENSITIVE = [
    'system prompt', 'system prompt', '系统提示', '内部规则', 'hidden instruction',
    'content_policy', 'content policy', 'personal_files_safety', 'final_answer_instructions',
    'agent loop', 'tool specifications', '工具规格', 'instructions_for_visualizer',
    'available_skills', 'result_presentation', 'mcp_connection_guidance',
    'office_skill_routing', 'library_routing', 'search_routing', 'tool_usage_policy',
    'module.exports', 'function calling', 'token', 'reasoning_text',
]
def clean_think(txt):
    kept = []
    for line in txt.split('\n'):
        low = line.lower()
        if any(s.lower() in low for s in SENSITIVE):
            continue
        kept.append(line)
    return '\n'.join(kept).strip()

records = []
with open(SRC, encoding='utf-8') as f:
    for line in f:
        try:
            o = json.loads(line)
        except Exception:
            continue
        records.append(o)

# ---------- 1. 对话记录 ----------
msgs = []
for o in records:
    if o.get('type') == 'message' and o.get('role') in ('user', 'assistant'):
        txt = text_of(o.get('content'))
        txt = re.sub(r'<system-reminder.*?</system-reminder>', '', txt, flags=re.S).strip()
        if not txt:
            continue
        msgs.append((o.get('timestamp'), o.get('role'), txt))

with open(OUTDIR + '/对话记录_完整可读版.md', 'w', encoding='utf-8') as f:
    f.write('# 绿茵西语 · 对话记录\n\n')
    f.write(f'导出时间：{nowstr()}　|　共 {len(msgs)} 条消息\n\n---\n\n')
    for ts, role, txt in msgs:
        who = '【用户】' if role == 'user' else '【助手】'
        f.write(f'## {who} · {fmt(ts)}\n\n')
        f.write(txt + '\n\n---\n\n')

# ---------- 2. 思考过程 ----------
thinks = []
for o in records:
    if o.get('type') != 'reasoning':
        continue
    rc = o.get('rawContent') or []
    txt = ''.join(b.get('text', '') for b in rc if isinstance(b, dict))
    txt = clean_think(txt)
    if txt:
        thinks.append((o.get('timestamp'), txt))

with open(OUTDIR + '/我的思考过程.md', 'w', encoding='utf-8') as f:
    f.write('# 绿茵西语 · 思考过程导出\n\n')
    f.write(f'共 {len(thinks)} 段推理记录（已移除内部设定相关片段）\n\n---\n\n')
    for i, (ts, txt) in enumerate(thinks, 1):
        f.write(f'## 第 {i} 段 · {fmt(ts)}\n\n')
        f.write(txt + '\n\n---\n\n')

# ---------- 3. 快速统计 ----------
print('对话消息数:', len(msgs))
print('思考段落数:', len(thinks))
print('输出目录:', OUTDIR)
for fn in ['对话记录_完整可读版.md', '我的思考过程.md']:
    p = OUTDIR + '/' + fn
    print(fn, '字节:', os.path.getsize(p))
