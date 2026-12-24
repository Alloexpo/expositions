# -*- coding: utf-8 -*-
"""Veille des expositions en région (Lille, Nantes, Aix-en-Provence, Marseille…), même principe que pour Paris :
les pages listées dans l'onglet « Sources » sont relues ; chaque nouvelle exposition trouvée (titre, dates, visuel,
description, lien) est ajoutée « À valider ». Les lieux et sources se gèrent dans l'onglet « Sources »."""
import re, datetime, urllib.parse, requests, html as _h
import scan
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36', 'Accept-Language': 'fr-FR,fr;q=0.9'}
M = {'janvier': 1, 'février': 2, 'fevrier': 2, 'mars': 3, 'avril': 4, 'mai': 5, 'juin': 6, 'juillet': 7, 'août': 8, 'aout': 8,
     'septembre': 9, 'octobre': 10, 'novembre': 11, 'décembre': 12, 'decembre': 12,
     'janv.': 1, 'janv': 1, 'févr.': 2, 'févr': 2, 'fevr.': 2, 'avr.': 4, 'avr': 4, 'juil.': 7, 'juil': 7, 'sept.': 9, 'sept': 9, 'oct.': 10, 'oct': 10, 'nov.': 11, 'nov': 11, 'déc.': 12, 'déc': 12, 'dec.': 12}
MP = '|'.join(sorted((re.escape(k) for k in M), key=len, reverse=True))
J = r"(?:(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+)?"
RX = re.compile(rf"{J}(\d{{1,2}})(?:er)?\s*({MP})?\s*(\d{{4}})?\s*(?:au|–|-|>|→|jusqu'au|jusqu’au)\s*{J}(\d{{1,2}})(?:er)?\s*({MP})\s*(\d{{4}})", re.I)
RX2 = re.compile(r"(\d{1,2})[./](\d{1,2})[./](\d{2,4})\s*(?:au|–|-|>|→)\s*(\d{1,2})[./](\d{1,2})[./](\d{2,4})")
def dates(txt):
    spans = []
    for m in RX.finditer(txt):
        d0, m0, y0, d1, m1, y1 = m.groups(); m1 = M[m1.lower()]; y1 = int(y1); m0 = M[m0.lower()] if m0 else m1
        y0 = int(y0) if y0 else (y1 if m0 <= m1 else y1 - 1)
        try:
            a, b = datetime.date(y0, m0, int(d0)), datetime.date(y1, m1, int(d1))
            if 7 <= (b - a).days <= 500: return a, b
            if 0 <= (b - a).days < 7: spans.append((a, b))
        except ValueError: pass
    for m in RX2.finditer(txt):
        g = [int(x) for x in m.groups()]; y0 = g[2] + 2000 if g[2] < 100 else g[2]; y1 = g[5] + 2000 if g[5] < 100 else g[5]
        try:
            a, b = datetime.date(y0, g[1], g[0]), datetime.date(y1, g[4], g[3])
            if 7 <= (b - a).days <= 500: return a, b
        except ValueError: pass
    # agendas des offices de tourisme : une exposition y est découpée en semaines (« Du 16 au 20 septembre », « Du 23 au 27 »…)
    if len(spans) >= 3:
        a, b = min(x[0] for x in spans), max(x[1] for x in spans)
        if 14 <= (b - a).days <= 500: return a, b
    return None, None
def fetch(u):
    try:
        r = requests.get(u, headers=UA, timeout=25)
        if r.status_code == 200 and 'html' in r.headers.get('content-type', ''):
            if not r.encoding or r.encoding.lower() == 'iso-8859-1': r.encoding = r.apparent_encoding
            return r.text
    except Exception: pass
    return None
def _meta(t, p):
    m = re.search(rf'<meta[^>]+(?:property|name)="{p}"[^>]+content="([^"]*)"', t) or re.search(rf'<meta[^>]+content="([^"]*)"[^>]+(?:property|name)="{p}"', t)
    return _h.unescape(m.group(1)).strip() if m else ''
def _text(t):
    t = re.sub(r'(?is)<(script|style|nav|header|footer|noscript)[^>]*>.*?</\1>', ' ', t)
    return re.sub(r'\s+', ' ', _h.unescape(re.sub(r'<[^>]+>', ' ', t)))
GENERIC = re.compile(r"^(accueil|bienvenue|home)\b|site (du |officiel)|^menu$", re.I)
def detail(u):
    t = fetch(u)
    if not t: return None
    h1s = [re.sub(r'\s+', ' ', _h.unescape(re.sub(r'<[^>]+>', ' ', x))).strip() for x in re.findall(r'(?is)<h1[^>]*>(.*?)</h1>', t)]
    h1 = next((x for x in h1s if x and not GENERIC.search(x)), '')     # certains sites mettent le nom du site dans un premier <h1>
    tt = re.search(r'(?is)<title[^>]*>(.*?)</title>', t); tt = _h.unescape(re.sub(r'\s+', ' ', tt.group(1))).strip() if tt else ''
    title = h1 or re.split(r'\s+[|–-]\s+', _meta(t, 'og:title'))[0] or re.split(r'\s+[|–-]\s+', tt)[0]
    txt = _text(t); desc = _meta(t, 'og:description') or _meta(t, 'description')
    a, b = dates(desc + ' ' + txt[:6000])
    m0 = re.search(r"(?i)\bà partir du\b", txt[:6000]); m1 = RX.search(txt[:6000])
    if m0 and (not m1 or m0.start() < m1.start()) and not dates(desc)[0]:
        a = b = None                                     # « À partir du … » sans date de fin (Mucem) : les autres dates de la page sont celles d'autres évènements
    img = _meta(t, 'og:image'); img = urllib.parse.urljoin(u, img) if img else ''
    m = re.search(r'(aHR0[A-Za-z0-9+/=]{20,})', img or '')          # offices de tourisme : vignette recadrée -> image d'origine (Apidae)
    if m:
        try:
            import base64; o = base64.b64decode(m.group(1) + '==').decode('utf-8', 'ignore')
            if o.startswith('http'): img = o
        except Exception: pass
    return dict(url=u, title=title.strip(' «»"'), desc=desc, text=txt, img=img, d0=a, d1=b)
def read_sources(wb):
    if 'Sources' not in wb.sheetnames: return []
    ws = wb['Sources']; out = []
    for r in ws.iter_rows(min_row=5, values_only=True):
        if r and r[0] and len(r) > 2 and r[2] and str(r[2]).startswith('http') and not str((r[4] if len(r) > 4 else '') or '').startswith('('):
            out.append(dict(ville=str(r[0]).split('(')[0].strip(), nom=r[1], url=str(r[2]), lieu=(r[3] if len(r) > 3 else None), motif=(r[4] if len(r) > 4 else None)))
    return out
def scan_sources(wb, today=None, max_links=30):
    today = today or datetime.date.today(); venues, known, rej = scan.known_and_rejected(wb)
    by_city = {}
    for sh in ('Expositions', 'Archives'):
        ws = wb[sh]; h, heads = scan.table_rows(ws); cL, cV = scan.col(heads, 'Lieu'), scan.col(heads, 'Ville')
        for r in ws.iter_rows(min_row=h + 1, values_only=True):
            if r and r[0] and r[cL - 1] and r[cV - 1]: by_city.setdefault(str(r[cV - 1]), set()).add(str(r[cL - 1]))
    new, stats = [], dict(sources=0, pages=0, ajoutees=0, sans_dates=0, lieu_inconnu=0, deja_connues=0, hors_fenetre=0)
    seen = set()
    for s in read_sources(wb):
        html = fetch(s['url']); stats['sources'] += 1
        if not html: continue
        try: motif = re.compile(s['motif'] or r'expo', re.I)
        except re.error: continue
        dom = urllib.parse.urlparse(s['url']).netloc
        links = []
        for m in re.finditer(r'href="([^"#]+)"', html):
            u = urllib.parse.urljoin(s['url'], _h.unescape(m.group(1)))
            if u.startswith('http') and motif.search(u) and u.rstrip('/') != s['url'].rstrip('/') and u not in links: links.append(u)
        for u in links[:max_links]:
            if u in seen: continue
            seen.add(u); d = detail(u); stats['pages'] += 1
            if not d or not d['title']: continue
            if not d['d0']: stats['sans_dates'] += 1; continue
            a, b = d['d0'], d['d1']
            if b < today + datetime.timedelta(days=10) or a > today + datetime.timedelta(days=420) or (b - a).days < 14: stats['hors_fenetre'] += 1; continue
            ven = s['lieu']
            if not ven:
                cands = [v for v in by_city.get(s['ville'], set()) | ({v for v in venues} if False else set()) if v and v.lower() in d['text'].lower()]
                ven = max(cands, key=len) if cands else None
            if not ven: stats['lieu_inconnu'] += 1; continue
            title = re.sub(r'^(Exposition|Expo)\s*:?\s*', '', d['title'], flags=re.I).strip()
            if re.fullmatch(r"(?i)(les )?(év[èée]nements?|expositions?( en cours| à venir| temporaires)?|agenda|programme|programmation|accueil|actualités?|à venir|en ce moment)", title) or len(title) < 4: continue
            ent = (scan.toks(title), a.isoformat(), ven)
            if any(scan.same(ent, k) for k in known) or any(scan.same(ent, k, 400) for k in rej) or any(scan.same(ent, (scan.toks(n['t']), n['a'], n['l'])) for n in new):
                stats['deja_connues'] += 1; continue
            new.append(dict(t=title, l=ven, v=s['ville'], a=a.isoformat(), b=b.isoformat(), tag='Autres et inclassables', re=scan.words(d['desc'] or d['text'][:900], 150),
                            px=None, pg=u, im=d['img'], bk=None, src=s['nom']))
    stats['ajoutees'] = len(new)
    return new, stats

# — Flux open data (moins coûteux que la lecture de pages) —
NANTES_API = 'https://data.nantesmetropole.fr/api/explore/v2.1/catalog/datasets/244400404_agenda-evenements-nantes-metropole_v2/records'
MUSEUM_RX = re.compile(r"mus[ée]e|ch[âa]teau des ducs|lieu unique|hab galerie|frac|chapelle de l.oratoire|passage sainte-croix|fondation|centre d.art|temple du go[ûu]t|maison de la poésie|atelier de l.imprimerie|mémorial", re.I)
def scan_api_nantes(wb, today, known, rej, tracked):
    """Expositions de l'agenda officiel de Nantes Métropole (une ligne par date : on regroupe par manifestation)."""
    out, seen = [], {}
    try:
        off = 0
        while off < 2000:
            r = requests.get(NANTES_API, params={'limit': 100, 'offset': off, 'where': f"types_libelles='Exposition' and date>='{today.isoformat()}'",
                                                 'select': 'id_manif,nom,description_evt,lieu,ville,date,lien_agenda,media_url,lieu_siteweb,gratuit,precisions_tarifs_evt'}, headers=UA, timeout=40).json()
            res = r.get('results', [])
            for x in res:
                k = x['id_manif']; d = datetime.date.fromisoformat(x['date'][:10])
                if k not in seen: seen[k] = dict(x, d0=d, d1=d)
                else: seen[k]['d0'] = min(seen[k]['d0'], d); seen[k]['d1'] = max(seen[k]['d1'], d)
            if len(res) < 100: break
            off += 100
    except Exception: return out
    for x in seen.values():
        lieu = (x.get('lieu') or '').strip(); ville = (x.get('ville') or 'Nantes').strip()
        if ville.lower() != 'nantes' or not (MUSEUM_RX.search(lieu) or lieu in tracked): continue
        a, b = x['d0'], x['d1']
        desc = x.get('description_evt') or ''
        m = dates(desc)                                  # la description donne souvent la vraie période (« du 8 mai au 8 novembre »)
        if m[0] and m[1] and m[1] >= b: a, b = min(a, m[0]), m[1]
        if (b - a).days < 14 or b < today + datetime.timedelta(days=10): continue
        title = re.sub(r'\s*[-–]\s*Exposition\s*$|^Exposition\s*:?\s*', '', x.get('nom') or '', flags=re.I).strip()
        if len(title) < 6 or title[0].islower() or re.search(r'\(\s*\+|^flash\b', title, re.I): continue
        ven = next((v for v in tracked if v.lower()[:12] in lieu.lower() or lieu.lower()[:12] in v.lower()), lieu)
        ent = (scan.toks(title), a.isoformat(), ven)
        if any(scan.same(ent, k) for k in known) or any(scan.same(ent, k, 400) for k in rej): continue
        px = 'Gratuit' if str(x.get('gratuit')).lower() == 'oui' else (x.get('precisions_tarifs_evt') or None)
        out.append(dict(t=title, l=ven, v='Nantes', a=a.isoformat(), b=b.isoformat(), tag='Autres et inclassables', re=scan.words(desc, 150), px=px,
                        pg=x.get('lien_agenda') or x.get('lieu_siteweb'), im=x.get('media_url'), bk=None, src='Agenda open data de Nantes Métropole'))
    return out

# — Bordeaux Métropole : agenda open data (Licence Ouverte, mis à jour chaque nuit, alimenté par les musées via OpenAgenda) —
BORDEAUX_API = 'https://datahub.bordeaux-metropole.fr/api/explore/v2.1/catalog/datasets/met_agenda/records'
# (motif sur le nom du lieu dans l'agenda, nom du lieu sur Alloexpo, ville)
BORDEAUX_LIEUX = [(re.compile(m, re.I), l, v) for m, l, v in [
    (r"mus[ée]e d.aquitaine", "Musée d'Aquitaine", 'Bordeaux'),
    (r"\bcapc\b", "CAPC – Musée d'art contemporain de Bordeaux", 'Bordeaux'),
    (r"galerie des beaux.arts", "Galerie des Beaux-Arts de Bordeaux", 'Bordeaux'),
    (r"mus[ée]e des beaux.arts|\bmusba\b", "Musée des Beaux-Arts de Bordeaux", 'Bordeaux'),
    (r"arts d[ée]coratifs|\bmadd\b", "MADD – Musée des Arts décoratifs et du Design", 'Bordeaux'),
    (r"mus[ée]um d.histoire naturelle|mus[ée]um de bordeaux", "Muséum de Bordeaux – sciences et nature", 'Bordeaux'),
    (r"\bfrac\b|\bm[ée]ca\b", "Frac Nouvelle-Aquitaine MÉCA", 'Bordeaux'),
    (r"cit[ée] du vin", "La Cité du Vin", 'Bordeaux'),
    (r"cap sciences", "Cap Sciences", 'Bordeaux'),
    (r"mus[ée]e (de la )?mer|mus[ée]e marine|mer marine", "Musée Mer Marine", 'Bordeaux'),
    (r"mus[ée]e national des douanes", "Musée national des douanes", 'Bordeaux'),
    (r"archives (de )?bordeaux", "Archives Bordeaux Métropole", 'Bordeaux'),
    (r"arc en r[êe]ve", "arc en rêve – centre d'architecture", 'Bordeaux'),
    (r"cr[ée]ation franche", "Musée de la Création Franche", 'Bègles'),
    (r"vieille [ée]glise", "Vieille Église de Mérignac", 'Mérignac'),
    (r"pierre brana", "Centre d'art contemporain Pierre Brana", 'Eysines'),
]]
_BX_NON = re.compile(r"\b(ateliers?|visites?|cours|stages?|concerts?|conf[ée]rences?|vernissages?|rencontres?|animations?|spectacles?|permanentes?|r[ée]alit[ée] virtuelle|contes?|b[ée]b[ée]s?|avant-premi[èe]re|gratuits?|ferm[ée]e?|dimanche du mois|mes premiers pas)\b", re.I)
def _session():
    from requests.adapters import HTTPAdapter
    from urllib3.util.retry import Retry
    s = requests.Session(); s.headers.update(UA)
    s.mount('https://', HTTPAdapter(max_retries=Retry(total=6, connect=6, read=6, backoff_factor=1.5, status_forcelist=[429, 500, 502, 503, 504])))
    return s
def agenda_bordeaux(today):
    """Tous les évènements à venir ou en cours de l'agenda. Lève une exception si l'agenda est illisible (hebdo.py le signale)."""
    S = _session(); out = []; off = 0
    while off < 9900:
        r = S.get(BORDEAUX_API, params={'limit': 100, 'offset': off, 'order_by': 'uid', 'where': f"lastdate_end>='{today.isoformat()}'",
              'select': 'uid,title_fr,description_fr,longdescription_fr,firstdate_begin,lastdate_end,location_name,location_city,keywords_fr,conditions_fr,originagenda_title,originagenda_uid,links,status'}, timeout=60)
        r.raise_for_status(); res = r.json()['results']; out += res
        if len(res) < 100: break
        off += 100
    return out
def _bx_jour(s): return datetime.date.fromisoformat(s[:10])
def expos_bordeaux(evts, today):
    """Expositions des musées suivis. Un même titre est souvent découpé en plusieurs périodes ou publié par deux agendas : on regroupe."""
    grp = {}
    for x in evts:
        if not x.get('title_fr') or not x.get('firstdate_begin') or not x.get('lastdate_end'): continue
        if '"id": 6' in str(x.get('status')) or 'annul' in str(x.get('status')).lower(): continue
        lieu = next(((l, v) for rx, l, v in BORDEAUX_LIEUX if rx.search(x.get('location_name') or '')), None)
        if not lieu: continue
        a, b = _bx_jour(x['firstdate_begin']), _bx_jour(x['lastdate_end']); brut = x['title_fr'].strip()
        if (b - a).days < 14 or _BX_NON.search(brut): continue
        desc = _h.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', (x.get('description_fr') or '') + '. ' + (x.get('longdescription_fr') or '')))).strip(' .')
        ind = ' '.join([brut, ' '.join(x.get('keywords_fr') or []), desc[:160]]).lower()
        if not re.search(r"\bexpo|accrochage", ind) and ((b - a).days < 60 or _BX_NON.search(desc[:400])): continue   # fiche laconique : admise si elle dure et ne décrit pas une animation
        if re.search(r"sur r[ée]servation|sans r[ée]servation, dans l", (x.get('conditions_fr') or ''), re.I) and not re.search(r"\bexpo|accrochage", brut.lower() + ' ' + ' '.join(x.get('keywords_fr') or []).lower()): continue
        m = re.search(r"^\W*exposition\s*(?:participative\s*)?[«\"“]([^»\"”]+)[»\"”]", brut, re.I)
        t = m.group(1) if m else re.sub(r"^\W*(l.)?(accrochage|exposition|expo)\s*(photos?|participative)?\s*[:\-–]*\s*", '', brut, flags=re.I)
        t = re.sub(r"\s*(?:,\s*)?(?:[àa]u? (?:la |l.)?(?:capc|madd|mus[ée]um|mus[ée]e|cap sciences|frac)\b.*)$", '', t, flags=re.I).strip(' «»"“”‘’\'.-–'); t = t + '"' if t.count('"') % 2 else t
        if len(t) < 4: continue
        d = dates(desc[:700])                         # « du 12 juin 2026 au 28 mars 2027 » écrit en toutes lettres : période réelle, plus large que les créneaux saisis
        if d[0] and d[1] and d[0] <= a and d[1] >= b: a, b = d
        officiel = x.get('originagenda_title') != 'Un air de Bordeaux'
        lk = [l.get('link') for l in (x.get('links') or [])] if isinstance(x.get('links'), list) else re.findall(r'https?://[^"\s]+', str(x.get('links') or ''))
        k = next((k for k in grp if k[0] == lieu[0] and (k[1] & scan.toks(t)) and scan.same((k[1], grp[k]['a'].isoformat(), ''), (scan.toks(t), a.isoformat(), ''), 400)), None)
        if k:
            g = grp[k]; g['a'], g['b'] = min(g['a'], a), max(g['b'], b)
            if officiel and not g['off']: g.update(t=t, desc=desc or g['desc'], off=True, uid=x['uid'], ag=x['originagenda_uid'])
            g['lk'] += lk; g['px'] = g['px'] or x.get('conditions_fr')
        else: grp[(lieu[0], frozenset(scan.toks(t)))] = dict(t=t, l=lieu[0], v=lieu[1], a=a, b=b, desc=desc, off=officiel, uid=x['uid'], ag=x['originagenda_uid'], lk=lk, px=x.get('conditions_fr'))
    out = []
    for g in grp.values():
        pg = next((u for u in g['lk'] if u and not re.search(r'openagenda|visite|atelier|billet|facebook|instagram|subid|event_agenda', u) and scan.toks(g['t']) & scan.toks(re.sub(r'[-/_.]', ' ', u))), None)
        out.append(dict(t=g['t'], l=g['l'], v=g['v'], a=g['a'].isoformat(), b=g['b'].isoformat(), re=g['desc'], px=(g['px'] or '')[:120], pg=pg, uid=str(g['uid']), oa=f"https://openagenda.com/agendas/{g['ag']}/events/{g['uid']}"))
    return sorted(out, key=lambda o: (o['l'], o['a']))
def affiche_openagenda(oa):
    try: t = _session().get(oa, timeout=30).text
    except Exception: return ''
    u = _meta(t, 'og:image') or ''
    return re.sub(r'/u/\d+x\d+/', '/', u)               # image d'origine plutôt que la vignette
def _image_locale(u, root):
    if not u: return ''
    try:
        import io, hashlib
        from PIL import Image
        p = Image.open(io.BytesIO(_session().get(u, timeout=40).content)).convert('RGB')
        if p.width > 880: p = p.resize((880, round(p.height * 880 / p.width)), Image.LANCZOS)
        b = io.BytesIO(); p.save(b, 'WEBP', quality=74, method=6); n = 'img/' + hashlib.sha1(b.getvalue()).hexdigest()[:16] + '.webp'
        open(f'{root}/{n}', 'wb').write(b.getvalue()); return n
    except Exception: return ''
def grands_evenements(evts, veille, data, adm, today, root='.'):
    """Évènements d'ampleur (etat.json → « veille_evenements ») : proposés « À valider » dès que l'agenda officiel publie leurs dates. Aucune date n'est calculée."""
    items = data.setdefault('items', []); ids = [i for i in items] + [n for n in (adm.get('a') or []) if isinstance(n, dict)]; ajouts = []
    refus = {str(x).lower() for x in (adm.get('x') or [])}
    for w in veille or []:
        rx = re.compile(w['motif'], re.I)
        src = [x for x in evts if rx.search(x.get('title_fr') or '') and x.get('firstdate_begin') and x.get('lastdate_end')]
        m = [(_bx_jour(x['firstdate_begin']), _bx_jour(x['lastdate_end'])) for x in src]
        m = [(a, b) for a, b in m if (b - a).days + 1 >= w.get('jours_min', 2)]
        if not m: continue
        an = min(a.year for a, b in m); a = min(a for a, b in m if a.year == an); b = max(b for a2, b in m if a2.year == an)
        t = f"{w['nom']} {an}"; i = f'{t}|{a.isoformat()}'
        if b < today or any(str(o.get('t', '')).strip().lower() == t.lower() for o in ids) or any(r.startswith(t.lower() + '|') for r in refus): continue
        z = next((x for x in src if (_bx_jour(x['firstdate_begin']), _bx_jour(x['lastdate_end'])) == (a, b)), src[0]); u = affiche_openagenda(f"https://openagenda.com/agendas/{z['originagenda_uid']}/events/{z['uid']}")
        items.append(dict(id=i, t=t, l=w['l'], v=w['v'], tg=['Évènement'], a=a.isoformat(), b=b.isoformat(), px=w.get('px', ''), du='N/A', pg=w.get('pg', ''), re=w['re'], im=_image_locale(u, root) or w.get('im', ''), src=u, nw=1, hb=1, ev=1, ap=1, pr=0, ll=w['ll'])); ajouts.append(t)
    return ajouts

_scan_pages = scan_sources
def scan_sources(wb, today=None, max_links=30):
    """Pages des musées et offices de tourisme (onglet « Sources ») + flux open data quand il en existe (Nantes)."""
    today = today or datetime.date.today()
    new, stats = _scan_pages(wb, today, max_links)
    venues, known, rej = scan.known_and_rejected(wb)
    tracked = set()
    for s in read_sources(wb) + [dict(ville='Nantes', lieu=None)]:
        if s.get('lieu') and s['ville'] == 'Nantes': tracked.add(s['lieu'])
    known = known + [(scan.toks(n['t']), n['a'], n['l']) for n in new]
    api = scan_api_nantes(wb, today, known, rej, tracked)
    stats['api_nantes'] = len(api); stats['ajoutees'] += len(api)
    return new + api, stats
