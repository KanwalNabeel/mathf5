#!/usr/bin/env python3
"""Builds one plain HTML page per topic (/grade-N/<topic>/) and one per grade (/grade-N/),
then rewrites sitemap.xml. Reads scripts/topics.json (all text is plain, so it is escaped).
Run from the repo root:  python3 scripts/build_topic_pages.py
"""
import json, os, re, shutil, datetime
from html import escape as esc

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://mathf5.com"
TODAY = datetime.date.today().isoformat()
D = json.load(open(os.path.join(ROOT, "scripts", "topics.json"), encoding="utf-8"))
STRANDS = D["strands"]
CSS = "/css/topic.css?v=20261223f"

LOGO = ('<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#072D59"/>'
        '<path d="M16 4 26 9.5 16 15 6 9.5Z" fill="#DBF2FC"/><path d="M6 9.5 16 15V27L6 21.5Z" fill="#7FB8E3"/>'
        '<path d="M26 9.5 16 15V27L26 21.5Z" fill="#FD6E88"/></svg>')


def slugify(s):
    s = s.lower().replace("&", " and ").replace("×", " times ").replace("÷", " divided by ")
    s = re.sub(r"[’'`]", "", s)
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s or "topic"


# ---------- slugs (unique inside a grade) ----------
topics = D["topics"]
slug = {}
for g in D["grades"]:
    seen = {}
    for tid in g["topics"]:
        base = slugify(topics[tid]["title"])
        n = seen.get(base, 0)
        seen[base] = n + 1
        slug[tid] = base if n == 0 else f"{base}-{n + 1}"
grade_info = {g["g"]: g for g in D["grades"]}


def url(tid):
    return f"/grade-{topics[tid]['grade']}/{slug[tid]}/"


def clip(s, n):
    s = re.sub(r"\s+", " ", s).strip()
    if len(s) <= n:
        return s
    cut = s[:n - 1].rsplit(" ", 1)[0].rstrip(",;:—-")
    return cut + "…"


def head(title, desc, path, extra=""):
    canon = SITE + path
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc, quote=True)}">
<link rel="canonical" href="{canon}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#072D59">
<meta property="og:title" content="{esc(title, quote=True)}">
<meta property="og:description" content="{esc(desc, quote=True)}">
<meta property="og:type" content="article">
<meta property="og:url" content="{canon}">
<meta property="og:site_name" content="Mathf5">
<meta property="og:image" content="{SITE}/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title, quote=True)}">
<meta name="twitter:description" content="{esc(desc, quote=True)}">
<meta name="twitter:image" content="{SITE}/og-image.jpg">
{extra}<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="{CSS}">
</head>
<body>
<header class="top">
  <a class="brand" href="/">{LOGO}Mathf5</a>
  <nav aria-label="Main"><a href="/#content">Content</a><a href="/#about">About</a><a href="/#contact-us">Contact</a></nav>
</header>
"""


def foot():
    links = "".join(f'<a href="/grade-{g["g"]}/">Grade {g["g"]}</a>' for g in D["grades"])
    return f"""<footer class="foot"><p>{links}</p>
<p>Mathf5 is free, with no account. Topics are organised like the Cambridge stages; all content is original and not affiliated with Cambridge.</p></footer>
</body>
</html>
"""


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + "</script>\n"


def crumbs(items):
    out = []
    for i, (name, href) in enumerate(items):
        out.append(f'<a href="{href}">{esc(name)}</a>' if href else f'<span style="margin:0" aria-current="page">{esc(name)}</span>')
    return '<nav class="crumbs" aria-label="Breadcrumb">' + "<span>›</span>".join(out) + "</nav>"


def crumb_ld(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + h}
                                for i, (n, h) in enumerate(items)]}


# ---------- topic page ----------
def topic_page(tid):
    t = topics[tid]
    g = t["grade"]
    gi = grade_info[g]
    strand = STRANDS[t["s"]]["name"]
    path = url(tid)
    title = f"{t['title']}: Grade {g} maths | Mathf5"
    if len(title) > 62:
        title = f"{t['title']} (Grade {g}) | Mathf5"
    desc = clip(f"{t['learn']} Free Grade {g} lesson with a worked example and unlimited practice questions.", 158)
    trail = [("Mathf5", "/"), (f"Grade {g}", f"/grade-{g}/"), (t["title"], path)]
    ld_obj = {"@context": "https://schema.org", "@type": "LearningResource", "name": t["title"],
              "description": t["learn"], "url": SITE + path, "inLanguage": "en", "isAccessibleForFree": True,
              "learningResourceType": "Lesson and practice", "educationalLevel": gi["stage"],
              "teaches": t["title"], "about": {"@type": "Thing", "name": strand},
              "provider": {"@type": "Organization", "name": "Mathf5", "url": SITE + "/"}}
    h = head(title, desc, path, ld(ld_obj) + ld(crumb_ld(trail)))
    b = ['<main>', crumbs([(n, hr) for n, hr in trail[:-1]] + [(t["title"], None)]), f'<h1>{esc(t["title"])}</h1>',
         f'<div class="tags"><span class="tag">Grade {g}</span><span class="tag">{esc(strand)}</span><span class="tag">{esc(gi["stage"])}</span></div>',
         f'<div class="idea"><b>The big idea.</b> {esc(t["learn"])}</div>',
         f'<div class="cta"><a class="btn" href="/#topic-{tid}">Start the interactive lesson</a>'
         f'<a class="btn ghost" href="/#topic-{tid}-practice">Practise this topic</a></div>']
    if t["life"]:
        b.append(f'<h2>Where you meet it</h2><p>{esc(t["life"])}</p>')
    if t["why"]:
        b.append(f'<h2>Why it works</h2><p>{esc(t["why"])}</p>')
    if t["demo"]:
        steps = "".join(f'<li><span>{esc(a)}</span><b>{esc(c)}</b></li>' for a, c in t["demo"]["s"])
        b.append(f'<h2>A worked example</h2><div class="worked"><p><b>{esc(t["demo"]["q"])}</b></p><ol>{steps}</ol></div>')
    if t["mistake"]:
        ex = f'<p><b>For example:</b> {esc(t["mistakeEx"])}</p>' if t["mistakeEx"] else ""
        b.append(f'<h2>Watch out</h2><div class="warn"><p>{esc(t["mistake"])}</p>{ex}</div>')
    if t["words"]:
        b.append('<h2>Key words</h2><div class="chips">' + "".join(f'<span class="chip">{esc(w)}</span>' for w in t["words"]) + "</div>")
    if t["recap"]:
        b.append('<h2>Recap</h2><ul class="recap">' + "".join(f"<li>{esc(x)}</li>" for x in t["recap"]) + "</ul>")
    # more in this grade and strand
    ids = gi["topics"]
    i = ids.index(tid)
    same = [x for x in ids if x != tid and topics[x]["s"] == t["s"]]
    near = sorted(same, key=lambda x: abs(ids.index(x) - i))[:6]
    if near:
        b.append(f'<h2>More {esc(strand.lower())} in Grade {g}</h2><ul class="grid">' +
                 "".join(f'<li><a href="{url(x)}">{esc(topics[x]["title"])}<small>{esc(clip(topics[x]["learn"], 90))}</small></a></li>' for x in near) + "</ul>")
    prev = f'<a href="{url(ids[i-1])}"><small>Previous</small>{esc(topics[ids[i-1]]["title"])}</a>' if i > 0 else '<span class="gap" aria-hidden="true"></span>'
    nxt = f'<a href="{url(ids[i+1])}"><small>Next</small>{esc(topics[ids[i+1]]["title"])}</a>' if i < len(ids) - 1 else '<span class="gap" aria-hidden="true"></span>'
    b.append(f'<div class="pn">{prev}{nxt}</div>')
    b.append(f'<p style="margin-top:28px"><a href="/grade-{g}/">All Grade {g} topics</a></p></main>')
    return h + "\n".join(b) + "\n" + foot()


# ---------- grade page ----------
def grade_page(g):
    gi = grade_info[g]
    path = f"/grade-{g}/"
    n = len(gi["topics"])
    title = f"Grade {g} maths: {n} lessons and practice | Mathf5"
    desc = clip(f"{gi['blurb']} {n} free interactive lessons with unlimited practice questions.", 158)
    trail = [("Mathf5", "/"), (f"Grade {g}", path)]
    ld_obj = {"@context": "https://schema.org", "@type": "CollectionPage", "name": f"Grade {g} maths", "url": SITE + path,
              "description": gi["blurb"], "inLanguage": "en", "isAccessibleForFree": True,
              "mainEntity": {"@type": "ItemList", "numberOfItems": n,
                             "itemListElement": [{"@type": "ListItem", "position": k + 1, "url": SITE + url(x), "name": topics[x]["title"]}
                                                 for k, x in enumerate(gi["topics"])]}}
    h = head(title, desc, path, ld(ld_obj) + ld(crumb_ld(trail)))
    b = ['<main>', crumbs([("Mathf5", "/"), (f"Grade {g}", None)]), f'<h1>Grade {g} maths</h1>',
         f'<div class="tags"><span class="tag">{esc(gi["stage"])}</span><span class="tag">{n} topics</span></div>',
         f'<div class="idea">{esc(gi["blurb"])}</div>',
         f'<div class="cta"><a class="btn" href="/#grade-{g}">Open Grade {g} in the app</a></div>']
    for sk, sv in STRANDS.items():
        ids = [x for x in gi["topics"] if topics[x]["s"] == sk]
        if not ids:
            continue
        b.append(f'<h2>{esc(sv["name"])}</h2><ul class="grid">' +
                 "".join(f'<li><a href="{url(x)}">{esc(topics[x]["title"])}<small>{esc(clip(topics[x]["learn"], 90))}</small></a></li>' for x in ids) + "</ul>")
    cur = ' aria-current="page"'
    others = "".join('<a href="/grade-%d/"%s>Grade %d</a>' % (o["g"], cur if o["g"] == g else "", o["g"]) for o in D["grades"])
    b.append(f'<h2>Other grades</h2><div class="gnav">{others}</div></main>')
    return h + "\n".join(b) + "\n" + foot()


def write(path, html):
    p = os.path.join(ROOT, path.strip("/"), "index.html")
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(html)


# clean old output, then build
for g in D["grades"]:
    shutil.rmtree(os.path.join(ROOT, f"grade-{g['g']}"), ignore_errors=True)
urls = []
for g in D["grades"]:
    write(f"/grade-{g['g']}/", grade_page(g["g"]))
    urls.append(f"/grade-{g['g']}/")
    for tid in g["topics"]:
        write(url(tid), topic_page(tid))
        urls.append(url(tid))

sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      f"  <url>\n    <loc>{SITE}/</loc>\n    <lastmod>{TODAY}</lastmod>\n  </url>"]
for u in urls:
    sm.append(f"  <url>\n    <loc>{SITE}{u}</loc>\n    <lastmod>{TODAY}</lastmod>\n  </url>")
sm.append("</urlset>\n")
open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8").write("\n".join(sm))
print(f"built {len(urls)} pages ({len(topics)} topics, {len(D['grades'])} grades); sitemap has {len(urls)+1} URLs")
