#!/usr/bin/env python3
"""Builds the English pages (en/*.html) from the Hebrew pages and docs/en.json.
Run from the site folder after changing a Hebrew page:   python docs/build_en.py
A Hebrew string that has no translation in docs/en.json is listed at the end and left in Hebrew."""
import re, json, os, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+os.sep
FILES=['index.html','dry-ice.html','thermal.html','ahu.html','cleanroom.html','cold-jet.html','electrical.html','about.html']
HEB=re.compile(r'[\u0590-\u05FF]')
D=json.load(open(ROOT+'docs/en.json',encoding='utf-8'))
norm=lambda s: re.sub(r'\s+',' ',s)

def segments(t):
    out=[]
    blocks=[(m.start(),m.end(),m.group(1).lower(),m.group(0)) for m in re.finditer(r'<(script|style)\b[^>]*>.*?</\1>',t,re.S|re.I)]
    mt=list(t)
    for s,e,k,_ in blocks:
        for i in range(s,e):
            if t[i]!='\n': mt[i]=' '
    mt=''.join(mt)
    mt=re.sub(r'<!--.*?-->',lambda m:' '*len(m.group(0)),mt,flags=re.S)
    for m in re.finditer(r'>([^<]+)<',mt):
        s=m.group(1)
        if HEB.search(s):
            out.append((m.start(1)+len(s)-len(s.lstrip()), m.start(1)+len(s.rstrip())))
    for m in re.finditer(r'\b(alt|aria-label|content|title|placeholder|data-caption|value|label)="([^"]*)"',mt):
        if HEB.search(m.group(2)): out.append((m.start(2),m.end(2)))
    for s,e,k,src in blocks:
        if k!='script': continue
        for m in re.finditer(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'',src):
            g=1 if m.group(1) is not None else 2
            if HEB.search(m.group(g)): out.append((s+m.start(g),s+m.end(g)))
    return sorted(set(out))

SWAP={'pr':'pl','pl':'pr','mr':'ml','ml':'mr','right':'left','left':'right','border-r':'border-l','border-l':'border-r'}
def flip_classes(m):
    def tok(c):
        pre,_,base=c.rpartition(':'); pre=pre+':' if pre else ''
        neg='-' if base.startswith('-') else ''; b=base.lstrip('-')
        if b in('text-right','text-left'): return pre+('text-left' if b=='text-right' else 'text-right')
        mm=re.match(r'^(pr|pl|mr|ml|right|left|border-r|border-l)(-.+)?$',b)
        if mm: return pre+neg+SWAP[mm.group(1)]+(mm.group(2) or '')
        return c
    return 'class="'+' '.join(tok(c) for c in m.group(1).split())+'"'

def page_url(f,en):
    slug='' if f=='index.html' else f[:-5]
    return 'https://karber.co.il/'+('en/' if en else '')+slug
def alternates(f):
    return (f'<link rel="alternate" hreflang="he-IL" href="{page_url(f,False)}">\n'
            f'<link rel="alternate" hreflang="en" href="{page_url(f,True)}">\n'
            f'<link rel="alternate" hreflang="x-default" href="{page_url(f,False)}">')
def lang_link(href,label,aria,lang):
    return (f'<a href="{href}" hreflang="{lang}" lang="{lang}" aria-label="{aria}" data-lang-switch '
            f'class="text-sm font-medium text-[#BDBDBD] hover:text-white transition-colors border border-[#35373C] px-2.5 py-1">{label}</a>')

missing=set()
def build(f):
    t=open(ROOT+f,encoding='utf-8').read()
    # --- Hebrew page: hreflang + language switch (idempotent) ---
    he=t
    he=re.sub(r'<link rel="alternate" hreflang="[^"]*" href="[^"]*">\n?','',he)
    he=he.replace('<link rel="canonical"',alternates(f)+'\n<link rel="canonical"',1)
    he=re.sub(r'\s*<a [^>]*data-lang-switch[^>]*>.*?</a>','',he,flags=re.S)
    sw=lang_link('en/'+f,'EN','English version','en')
    he=re.sub(r'(\n\s*)(<a href="(?:index\.html)?#contact"\s+class="bg-\[#FFCA1E\] text-\[#1A1A1A\] text-sm font-bold px-5)',lambda m:m.group(1)+sw+m.group(1)+m.group(2),he,count=1)
    he=re.sub(r'(\n\s*)(<div class="border-t border-\[#35373C\] mt-2 pt-4 flex flex-col gap-3">)',lambda m:m.group(1)+sw.replace('border border-[#35373C] px-2.5 py-1','mob-link py-2.5 px-3 self-start').replace('>EN<','>English<')+m.group(1)+m.group(2),he,count=1)
    # phone: the switch is always visible in the top bar, next to the menu button
    bar=sw.replace('class="text-sm font-medium text-[#BDBDBD] hover:text-white transition-colors border border-[#35373C] px-2.5 py-1">EN','class="lang-bar text-sm font-medium text-white">English')
    he=re.sub(r'(\n\s*)(<!-- Hamburger -->)',lambda m:m.group(1)+bar+m.group(1)+m.group(2),he,count=1)
    open(ROOT+f,'w',encoding='utf-8').write(he)
    # --- English page ---
    t=he
    for a,b in reversed(segments(t)):
        k=norm(t[a:b])
        if k in D: t=t[:a]+D[k]+t[b:]
        else: missing.add((f,k))
    t=re.sub(r'<html[^>]*>','<html lang="en" dir="ltr">',t,count=1)
    t=re.sub(r'class="([^"]*)"',flip_classes,t)
    for a,b in [('arrow-left','arrow-right'),('chevron-left','chevron-right')]:
        t=t.replace(f'data-lucide="{a}"','data-lucide="@@"').replace(f'data-lucide="{b}"',f'data-lucide="{a}"').replace('data-lucide="@@"',f'data-lucide="{b}"')
    t=t.replace('data-lucide="arrow-up-left"','data-lucide="arrow-up-right"').replace(' style="text-align:right"','')
    t=t.replace('linear-gradient(to left, rgba(14,15,17,0.92)','linear-gradient(to right, rgba(14,15,17,0.92)')
    t=t.replace('text-align:right;','text-align:left;').replace('#lb-prev { right: 1.25rem; }','#lb-prev { left: 1.25rem; }').replace('#lb-next { left: 1.25rem; }','#lb-next { right: 1.25rem; }')
    # asset paths one level up
    t=re.sub(r'((?:src|href|data-src|content)=")(images/|fx\.css|fx\.js|favicon|manifest|training/)',r'\1../\2',t)
    t=re.sub(r'srcset="([^"]*)"',lambda m:'srcset="'+re.sub(r'(^|,\s*)images/',r'\1../images/',m.group(1))+'"',t)
    t=re.sub(r"url\((['\"]?)images/",r"url(\1../images/",t)
    # urls
    t=t.replace(f'<link rel="canonical" href="{page_url(f,False)}">',f'<link rel="canonical" href="{page_url(f,True)}">')
    t=t.replace(f'<meta property="og:url" content="{page_url(f,False)}">',f'<meta property="og:url" content="{page_url(f,True)}">')
    t=t.replace('content="he_IL"','content="en_US"').replace('"inLanguage": "he"','"inLanguage": "en"').replace('"inLanguage":"he"','"inLanguage":"en"')
    # language switch points back to Hebrew
    t=re.sub(r'<a href="en/[^"]*" hreflang="en" lang="en" aria-label="English version"','<a href="../'+f+'" hreflang="he" lang="he" aria-label="גרסה בעברית"',t)
    t=re.sub(r'(data-lang-switch[^>]*>)EN</a>',r'\1עב</a>',t)
    t=re.sub(r'(data-lang-switch[^>]*>)English</a>',r'\1עברית</a>',t)
    os.makedirs(ROOT+'en',exist_ok=True)
    open(ROOT+'en/'+f,'w',encoding='utf-8').write(t)
for f in FILES: build(f)
print('built',len(FILES),'English pages in en/')
if missing:
    print('NOT TRANSLATED (add to docs/en.json):')
    for f,k in sorted(missing): print(' ',f,'|',k[:110])
