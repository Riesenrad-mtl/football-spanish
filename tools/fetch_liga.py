#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
从西甲官网(laliga.com)抓取各球队真实文章正文，清洗成段落。
用法:
  python3 fetch_liga.py sample                       # 抓样本验证
  python3 fetch_liga.py fetch <plan.json> <out.json> # 按计划抓取
计划格式: [{cat, club, level, urls:[...]}]
输出: paras_raw: [西语段落...]，zh 后续翻译填入
"""
import sys, os, re, json, time
import urllib.request
from bs4 import BeautifulSoup

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 西甲官网正文里常见的无关推广段落，过滤掉
JUNK = re.compile(
    r"Máster|master|Fundación LALIGA|LALIGA Genuine|suscríb|Cookie|privacidad|"
    r"descarga|aplicación|newsletter|síguenos|redes sociales|términos|legal|"
    r"Ver más|Leer más|Comparte|Etiquetas|Relacionadas|Publicidad", re.I)

def fetch(url, timeout=35):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
        "Accept": "text/html,application/xhtml+xml",
    })
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read().decode("utf-8", "ignore")
    except Exception:
        return None

def clean(t):
    t = t.replace("\u00a0", " ").replace("\r", " ")
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r"\s*\n\s*", " ", t)
    return t.strip()

def extract(html):
    s = BeautifulSoup(html, "html.parser")
    for tag in s(["script", "style", "nav", "header", "footer", "aside", "noscript", "svg", "form"]):
        tag.decompose()
    title = ""
    h1 = s.find("h1")
    if h1:
        title = clean(h1.get_text(" ", strip=True))
    # 西甲官网正文 p 很多，取所有 p 中长度>=80 的作为正文候选
    cands = []
    for p in s.find_all("p"):
        txt = clean(p.get_text(" ", strip=True))
        if len(txt) >= 80 and not JUNK.search(txt):
            cands.append(txt)
    # 去重保序
    seen = set(); paras = []
    for t in cands:
        if t in seen: continue
        seen.add(t)
        paras.append(t)
    return title, paras

def date_from_url(url):
    # laliga url 一般不带日期；尝试从正文元数据略过
    return ""

def process(url, cat, club, level):
    html = fetch(url)
    if not html:
        return None
    title, paras = extract(html)
    if len(paras) < 1:
        return None
    clean_paras = []
    for p in paras:
        if len(p) > 900:
            p = p[:900]
        clean_paras.append(p)
    if not title:
        m = re.search(r"/([^/]+)/?$", url)
        title = (m.group(1) if m else url).replace("-", " ")[:80]
    return {
        "cat": cat, "club": club, "level": level,
        "title": title,
        "source": f"西甲官网 · {club}",
        "url": url, "context": "", "paras_raw": clean_paras
    }

def sample():
    urls = [l.strip() for l in open("/tmp/ll_all_urls.txt", encoding="utf-8") if l.strip()]
    kw = "atletico"
    pool = [u for u in urls if "/noticias/" in u and kw in u][:3]
    for u in pool:
        print("\nURL:", u)
        r = process(u, "report", "马竞", "B1")
        if not r:
            print("  FAIL"); continue
        print("  TITLE:", r["title"], "| PARAS:", len(r["paras_raw"]))
        for p in r["paras_raw"][:4]:
            print("   -", p[:150])

def fetch_plan(plan_path, out_path):
    plan = json.load(open(plan_path, encoding="utf-8"))
    out = []
    for grp in plan:
        cat, club, level, urls = grp["cat"], grp["club"], grp["level"], grp["urls"]
        print(f"\n## {cat} / {club}: {len(urls)} 篇", flush=True)
        ok = 0
        for u in urls:
            r = process(u, cat, club, level)
            if r:
                out.append(r); ok += 1
                print("  OK", len(r["paras_raw"]), "段 |", r["title"][:45], flush=True)
            else:
                print("  FAIL", u[-60:], flush=True)
            time.sleep(0.2)
        print(f"  成功 {ok}/{len(urls)}", flush=True)
    json.dump(out, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"\n总计 {len(out)} 篇 -> {out_path}", flush=True)

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "sample":
        sample()
    elif len(sys.argv) > 3 and sys.argv[1] == "fetch":
        fetch_plan(sys.argv[2], sys.argv[3])
