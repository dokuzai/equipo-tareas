#!/usr/bin/env python3
"""Crawl a site (live URL) and verify every internal link/asset returns 200. Usage: check_links.py https://host/base/"""
import sys, re, urllib.request, urllib.parse
from html.parser import HTMLParser
start = sys.argv[1].rstrip('/') + '/'
origin = urllib.parse.urlparse(start)
class P(HTMLParser):
    def __init__(s): super().__init__(); s.l=[]
    def handle_starttag(s, t, a):
        a = dict(a)
        for k in ('href','src','poster'):
            if k in a: s.l.append(a[k])
        if t=='meta' and a.get('property') in ('og:image','og:url') : s.l.append(a.get('content',''))
def get(u):
    r = urllib.request.Request(u, headers={'User-Agent':'link-check'})
    try:
        with urllib.request.urlopen(r, timeout=30) as x: return x.status, x.read(), x.headers.get('content-type','')
    except urllib.error.HTTPError as e: return e.code, b'', ''
seen, queue, bad, pages = set(), [start], [], 0
while queue:
    u = queue.pop()
    if u in seen: continue
    seen.add(u)
    st, body, ct = get(u)
    if st != 200: bad.append((u, st)); continue
    if 'html' in ct:
        pages += 1
        p = P(); p.feed(body.decode('utf8','replace'))
        for l in p.l:
            if not l or l.startswith(('mailto:','tel:','#','javascript:','data:')): continue
            full = urllib.parse.urljoin(u, l).split('#')[0]
            pr = urllib.parse.urlparse(full)
            if pr.netloc != origin.netloc: continue
            if not pr.path.startswith(origin.path): bad.append((full, 'outside base (from '+u+')')); continue
            queue.append(full)
print(f'pages crawled: {pages}, urls checked: {len(seen)}')
for b in bad: print('BAD', b)
sys.exit(1 if bad else 0)
