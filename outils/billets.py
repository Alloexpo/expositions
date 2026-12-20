# -*- coding: utf-8 -*-
"""Alloexpo — mise à jour automatique des billetteries (appelée par hebdo.py, sans IA).

Pour chaque exposition en cours ou à venir :
  1. statut : « ouverte » dès que l'exposition a commencé ou commence dans les 2 jours
     (la page publique applique aussi cette règle chaque jour, sans attendre la recherche du lundi) ;
  2. lien : s'il manque, on le cherche sur la page de l'exposition (site du lieu) ; s'il est mort (404/410), on le remplace ;
     à défaut, on reprend la billetterie générale du lieu quand au moins deux autres expositions du même lieu l'utilisent.
Ce qu'a réglé le propriétaire dans la page Admin reste prioritaire (la page publique applique ses réglages en dernier).
Résultat : billets.js (lu par la page publique) et data.json (vu par la page Admin)."""
import re, json, datetime, urllib.parse, html as _h, collections, concurrent.futures as cf
import requests

UA = {'User-Agent': 'Alloexpo-bot/1.0 (+https://alloexpo.github.io/expositions/)', 'Accept-Language': 'fr-FR,fr;q=0.9'}
JOURS_AVANT = 2
HOTES = re.compile(r'billet|ticket|tix|recreatex|utick|weezevent|digitick|fnacspectacles|ticketmaster|francebillet|seetickets|shop\.|boutique\.|reservation|booking|helloasso|eventbrite|apidae|tourinsoft|vivaticket|ingresso|secutix|tickeasy|mapado|placeminute', re.I)
REVENDEURS = re.compile(r'tiqets|getyourguide|viator|musement|klook|civitatis|headout|stubhub|viagogo', re.I)
MOTS_LIEN = re.compile(r'billet|ticket|r[ée]serv|booking|acheter|achat|tickets?', re.I)
MOTS_TEXTE = re.compile(r'billet|r[ée]server|r[ée]servation|acheter|achetez|tickets?|prendre (vos|mes|un) places?', re.I)
EXCLUS = re.compile(r'facebook|twitter|x\.com|instagram|linkedin|youtube|pinterest|whatsapp|mailto:|tel:|javascript:|\.pdf($|\?)|groupe|scolaire|professionn|/pro/|espace-pro|b2b|entreprise|document|salle|lecteur|biblioth|mecen|privatis|carte-|abonnement|adh[ée]sion|cadeau|gift|newsletter|presse', re.I)
OKU = lambda u: u if isinstance(u, str) and re.match(r'^https?://[^\s<>"\']+$', u) else ''


def _get(u, t=20):
    try:
        r = requests.get(u, headers=UA, timeout=t, allow_redirects=True)
        return r
    except Exception:
        return None


def vivant(u):
    """Faux seulement si la page n'existe plus (404/410) ; un site qui refuse les robots (403…) est présumé vivant."""
    r = _get(u, 15)
    return True if r is None else r.status_code not in (404, 410)


def chercher_lien(pg):
    """Lien de billetterie trouvé sur la page de l'exposition, ou ''."""
    r = _get(pg)
    if not r or r.status_code != 200 or 'html' not in r.headers.get('content-type', ''):
        return ''
    if not r.encoding or r.encoding.lower() == 'iso-8859-1':
        r.encoding = r.apparent_encoding
    best, score = '', 0
    for m in re.finditer(r'(?is)<a\b[^>]*href="([^"#]+)"[^>]*>(.*?)</a>', r.text):
        u = urllib.parse.urljoin(r.url, _h.unescape(m.group(1)).strip())
        txt = re.sub(r'\s+', ' ', _h.unescape(re.sub(r'<[^>]+>', ' ', m.group(2)))).strip()[:120]
        if not OKU(u) or EXCLUS.search(u) or REVENDEURS.search(u) or u.rstrip('/') == r.url.rstrip('/'):
            continue
        host = urllib.parse.urlparse(u).netloc
        s = (2 if HOTES.search(host) else 0) + (1 if MOTS_LIEN.search(urllib.parse.urlparse(u).path + '?' + urllib.parse.urlparse(u).query) else 0) + (2 if MOTS_TEXTE.search(txt) else 0)
        if s > score:
            best, score = u, s
    if score >= 3 and vivant(best):
        return best
    return ''


def maj(data, adm, today=None):
    """Met à jour data.json (en place) et renvoie (dictionnaire pour billets.js, statistiques)."""
    today = today or datetime.date.today()
    t0, t2 = today.isoformat(), (today + datetime.timedelta(days=JOURS_AVANT)).isoformat()
    E = adm.get('e') or {}
    X = set(map(str, adm.get('x') or []))
    items = {i['id']: dict(i) for i in data.get('items', [])}
    for n in adm.get('a') or []:
        if isinstance(n, dict) and n.get('id') and n['id'] not in items:
            items[n['id']] = dict(n)
    for k, v in E.items():                                   # vue effective : réglages de l'Admin appliqués
        if k in items and isinstance(v, dict):
            items[k].update({kk: vv for kk, vv in v.items() if kk in ('a', 'b', 'pg', 'bk', 'px', 'l')})
    vis = [o for o in items.values() if o['id'] not in X and not o.get('ev') and o.get('b', '') >= t0 and o.get('a')]
    # billetterie générale d'un lieu : même lien utilisé par au moins deux expositions de ce lieu
    par_lieu = collections.defaultdict(collections.Counter)
    for o in items.values():
        u = OKU((o.get('bk') or {}).get('u'))
        if u and o.get('l'):
            par_lieu[o['l']][u] += 1
    manuel = lambda o: isinstance(E.get(o['id']), dict) and 'bk' in E[o['id']]
    a_chercher, a_tester = [], []
    for o in vis:
        if manuel(o):
            continue
        u = OKU((o.get('bk') or {}).get('u'))
        (a_tester if u else a_chercher).append(o)
    with cf.ThreadPoolExecutor(8) as ex:
        morts = {o['id'] for o, ok in zip(a_tester, ex.map(lambda o: vivant(o['bk']['u']), a_tester)) if not ok}
    a_chercher += [o for o in a_tester if o['id'] in morts]
    with cf.ThreadPoolExecutor(8) as ex:
        trouves = dict(zip([o['id'] for o in a_chercher], ex.map(lambda o: chercher_lien(OKU(o.get('pg'))) if OKU(o.get('pg')) else '', a_chercher)))
    out, st = {}, dict(ouvertes_par_la_date=0, liens_trouves=0, liens_lieu=0, liens_morts=len(morts), sans_lien=0)
    for o in vis:
        bk = dict(o.get('bk') or {})
        u = OKU(bk.get('u'))
        if o['id'] in trouves:
            nu = trouves[o['id']]
            if not nu:
                c = [(x, n) for x, n in par_lieu.get(o.get('l'), {}).items() if n >= 2 and x != u]
                nu = max(c, key=lambda z: z[1])[0] if c else ''
                if nu: st['liens_lieu'] += 1
            else:
                st['liens_trouves'] += 1
            u = nu if nu else ('' if o['id'] in morts else u)
        s = bk.get('s') if bk.get('s') in ('open', 'closed', 'unk') else 'unk'
        if o['a'] <= t2 and s != 'open':
            s = 'open'; st['ouvertes_par_la_date'] += 1
        if not u: st['sans_lien'] += 1
        if not o.get('bk') and not u and o['a'] > t2:
            continue                                         # rien à dire pour l'instant
        if not o.get('bk') and not u and re.search(r'gratuit|entr[ée]e libre|acc[èe]s libre', o.get('px') or '', re.I):
            continue                                         # exposition gratuite : pas de billetterie
        nb = {'s': s, 'u': u or None}
        if manuel(o):
            continue
        out[o['id']] = nb
    for it in data.get('items', []):                         # la page Admin voit la même chose
        if it['id'] in out:
            it['bk'] = out[it['id']]
    return out, st


def ecrire_js(path, bkt, today, vis=None):
    J = lambda x: json.dumps(x or {}, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    open(path, 'w', encoding='utf-8').write(f'/* Billetteries et visuels mis à jour automatiquement le {today.isoformat()} (outils/billets.py, outils/recurrents.py) */\nwindow.BKT={J(bkt)};\nwindow.VIS={J(vis)};\n')
