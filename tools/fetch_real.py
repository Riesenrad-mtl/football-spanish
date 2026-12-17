#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
从皇马 sitemap 抓取真实文章正文，清洗成段落。
用法:
  python3 fetch_real.py sample          # 每类抓3篇样本
  python3 fetch_real.py fetch <plan.json> <out.json>   # 按计划抓取
计划文件格式: [{cat, club, level, urls:[...]}]
输出: [{cat,club,level,source,url,title,context,paras:[[es,zh],...]}]  zh先留空
"""
import sys, os, re, json, time, unicodedata
import urllib.request, urllib.error
from bs4 import BeautifulSoup

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "es-ES,es;q=0.9"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read().decode("utf-8", "ignore")
    except Exception as e:
        return None

def clean_text(t):
    t = t.replace("\u00a0", " ").replace("\r", " ")
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r"\s*\n\s*", " ", t)
    return t.strip()

def extract(html):
    s = BeautifulSoup(html, "html.parser")
    for tag in s(["script", "style", "nav", "header", "footer", "aside", "noscript", "svg", "form"]):
        tag.decompose()
    # 标题
    title = ""
    h1 = s.find("h1")
    if h1:
        title = clean_text(h1.get_text(" ", strip=True))
    # 正文容器：找包含最多 <p> 的 article/section/div
    paras = []
    # 优先 article
    candidates = s.find_all(["article"])
    if not candidates:
        candidates = s.find_all(["div", "section"], class_=re.compile(r"body|content|text|article|noticia|detail", re.I))
    best = None
    best_score = 0
    for c in candidates:
        ps = c.find_all("p")
        score = sum(len(clean_text(p.get_text(" ", strip=True))) for p in ps)
        if score > best_score:
            best_score, best = score, c
    if best:
        for p in best.find_all("p"):
            txt = clean_text(p.get_text(" ", strip=True))
            if len(txt) >= 40:
                paras.append(txt)
    return title, paras

def classify_source(url):
    m = re.search(r"/(\d{2}-\d{2}-(\d{4}))/?$", url)
    date = ""
    dm = re.search(r"(\d{2}-\d{2}-\d{4})", url)
    if dm:
        p = dm.group(1).split("-")
        date = f"{p[2]}-{p[1]}-{p[0]}"
    return date

def title_from_url(url):
    m = re.search(r"/([^/]+)/?$", url)
    slug = m.group(1) if m else ""
    slug = re.sub(r"-\d{2}-\d{2}-\d{4}$", "", slug)
    parts = slug.split("-")
    # 保留有意义的词，去掉常见无意义词
    DROP = {"de","del","la","el","los","las","un","una","ante","frente","al","a","en","y","por","para","con"}
    words = [w for w in parts if w not in DROP and len(w) > 2]
    return " ".join(words[:8])

def process(url, cat, club, level):
    html = fetch(url)
    if not html:
        return None
    title, paras = extract(html)
    if len(paras) < 1:
        return None
    # 去掉过长的（可能是列表误抓）与重复
    seen = set()
    clean = []
    for p in paras:
        if p in seen: continue
        seen.add(p)
        if len(p) > 900: p = p[:900]
        clean.append(p)
    # 过滤掉明显的非正文（视频推广等）
    clean = [p for p in clean if not re.search(r"Disfruta en RM Play|ver vídeo|suscríbete", p, re.I)]
    if len(clean) < 1:
        return None
    if not title:
        title = title_from_url(url)
    # 正文首句若以人名开头且标题太泛，用首句前60字补充
    date = classify_source(url)
    return {
        "cat": cat, "club": club, "level": level,
        "title": title, "source": f"皇家马德里官网 · {date}" if date else "皇家马德里官网",
        "url": url, "context": "", "paras_raw": clean
    }

def sample():
    types = ["ruedas-de-prensa", "cronicas", "convocatorias", "actualidad/entrevista"]
    urls = [l.strip() for l in open("/tmp/all_urls.txt") if l.strip()]
    for kw in types:
        pool = [u for u in urls if f"/{kw}" in u and "/futbol/primer-equipo/" in u]
        print(f"\n########## {kw} (pool={len(pool)}) ##########")
        for u in pool[:3]:
            r = process(u, kw, "皇马", "B1")
            if not r:
                print("FAIL", u); continue
            print("\nURL:", u)
            print("TITLE:", r["title"])
            print("PARAS:", len(r["paras_raw"]))
            for p in r["paras_raw"][:4]:
                print("  -", p[:260])

def fetch_plan(plan_path, out_path):
    plan = json.load(open(plan_path, encoding="utf-8"))
    out = []
    for grp in plan:
        cat, club, level, urls = grp["cat"], grp["club"], grp["level"], grp["urls"]
        print(f"\n## {cat} / {club}: {len(urls)} 篇")
        ok = 0
        for u in urls:
            r = process(u, cat, club, level)
            if r:
                out.append(r); ok += 1
                print("  OK", len(r["paras_raw"]), "段", r["title"][:40])
            else:
                print("  FAIL", u)
            time.sleep(0.3)
        print(f"  成功 {ok}/{len(urls)}")
    json.dump(out, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"\n总计 {len(out)} 篇 -> {out_path}")

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "sample":
        sample()
    elif len(sys.argv) > 3 and sys.argv[1] == "fetch":
        fetch_plan(sys.argv[2], sys.argv[3])
