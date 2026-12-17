#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
从巴萨官网 sitemap 抓取真实文章正文，清洗成段落。
用法:
  python3 fetch_barca.py urls            # 抓全部文章URL列表
  python3 fetch_barca.py sample          # 抓样本验证正文
  python3 fetch_barca.py fetch <plan.json> <out.json>
"""
import sys, os, re, json, time, random
import urllib.request
from bs4 import BeautifulSoup

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "es-ES,es;q=0.9"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read().decode("utf-8", "ignore")
    except Exception:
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
    title = ""
    h1 = s.find("h1")
    if h1:
        title = clean_text(h1.get_text(" ", strip=True))
    # 巴萨正文容器
    body = s.select_one(".js-article-body, .article__content, [class*=article-body]")
    paras = []
    if body:
        for p in body.find_all("p"):
            txt = clean_text(p.get_text(" ", strip=True))
            if len(txt) >= 40:
                paras.append(txt)
    # 兜底：全页找最长p容器
    if len(paras) < 1:
        cands = s.find_all(["article", "div", "section"], class_=re.compile(r"body|content|text|article", re.I))
        best, score = None, 0
        for c in cands:
            ps = c.find_all("p")
            sc = sum(len(clean_text(p.get_text(" ", strip=True))) for p in ps)
            if sc > score:
                score, best = sc, c
        if best:
            for p in best.find_all("p"):
                txt = clean_text(p.get_text(" ", strip=True))
                if len(txt) >= 40:
                    paras.append(txt)
    return title, paras

def title_from_url(url):
    m = re.search(r"/(\d+)/([^/]+)/?$", url)
    slug = m.group(2) if m else (re.search(r"/([^/]+)/?$", url).group(1) if re.search(r"/([^/]+)/?$", url) else "")
    parts = slug.split("-")
    DROP = {"de","del","la","el","los","las","un","una","ante","frente","al","a","en","y","por","para","con","barca","fc","barcelona"}
    words = [w for w in parts if w not in DROP and len(w) > 2]
    return " ".join(words[:8])

def process(url, cat, level="B1"):
    html = fetch(url)
    if not html:
        return None
    title, paras = extract(html)
    seen, clean = set(), []
    for p in paras:
        if p in seen: continue
        seen.add(p)
        if len(p) > 900: p = p[:900]
        clean.append(p)
    # 过滤非正文
    clean = [p for p in clean if not re.search(r"Comparte|Comparte este|Fecha de publicación|Viber|WhatsApp|Twitter|Facebook", p, re.I)]
    if len(clean) < 1:
        return None
    if not title or len(title) < 5:
        title = title_from_url(url)
    return {
        "cat": cat, "club": "巴萨", "level": level,
        "title": title, "source": "巴塞罗那官网",
        "url": url, "context": "", "paras_raw": clean
    }

def get_urls():
    out = []
    for i in range(1, 151):
        xml = fetch(f"https://www.fcbarcelona.es/es/sitemap/articles/{i}/sitemap.xml", timeout=15)
        if not xml: continue
        for m in re.findall(r"<loc>([^<]*)</loc>", xml):
            if "/es/futbol/primer-equipo/noticias/" in m:
                out.append(m)
        if i % 30 == 0:
            print(f"  已扫 {i}/150, 累计URL {len(out)}", flush=True)
    out = sorted(set(out))
    with open("/tmp/barca_urls.txt", "w", encoding="utf-8") as f:
        f.write("\n".join(out))
    print(f"巴萨一线队新闻URL {len(out)} 条 -> /tmp/barca_urls.txt")

def sample():
    urls = [l.strip() for l in open("/tmp/barca_urls.txt", encoding="utf-8") if l.strip()]
    print("URL池", len(urls))
    random.seed(7)
    for u in random.sample(urls, min(6, len(urls))):
        r = process(u, "news")
        if not r:
            print("FAIL", u); continue
        print("\nURL:", u)
        print("TITLE:", r["title"])
        print("PARAS:", len(r["paras_raw"]))
        for p in r["paras_raw"][:4]:
            print("  -", p[:200])

def fetch_plan(plan_path, out_path):
    plan = json.load(open(plan_path, encoding="utf-8"))
    out = []
    for grp in plan:
        cat, level, urls = grp["cat"], grp["level"], grp["urls"]
        print(f"\n## {cat} / 巴萨: {len(urls)} 篇", flush=True)
        ok = 0
        for u in urls:
            r = process(u, cat, level)
            if r:
                out.append(r); ok += 1
                print("  OK", len(r["paras_raw"]), "段", r["title"][:40], flush=True)
            else:
                print("  FAIL", u, flush=True)
            time.sleep(0.3)
        print(f"  成功 {ok}/{len(urls)}", flush=True)
    json.dump(out, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"\n总计 {len(out)} 篇 -> {out_path}")

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "urls":
        get_urls()
    elif len(sys.argv) > 1 and sys.argv[1] == "sample":
        sample()
    elif len(sys.argv) > 3 and sys.argv[1] == "fetch":
        fetch_plan(sys.argv[2], sys.argv[3])
