# -*- coding: utf-8 -*-
"""Alloexpo — grands évènements annuels (Journées du patrimoine, Fête des Lumières…), sans IA.

Chaque lundi, hebdo.py appelle prochaines() : pour chaque évènement de etat.json → "recurrents", si l'édition
suivante n'existe pas encore (ni sur le site, ni dans « À valider »), elle est ajoutée dans data.json
« À valider », avec des dates calculées et la mention « dates à confirmer ». Le propriétaire corrige les dates
dans la page Admin quand elles sont officielles. Rien n'est inventé : texte, lien et visuel viennent de etat.json."""
import datetime


def _jep(y):                      # 3e week-end de septembre (samedi-dimanche)
    d = datetime.date(y, 9, 1)
    sat = d + datetime.timedelta(days=(5 - d.weekday()) % 7 + 14)
    return sat, sat + datetime.timedelta(days=1)


def _fdl(y):                      # 4 soirs qui comprennent toujours le 8 décembre
    h = datetime.date(y, 12, 8)
    if h.weekday() in (6, 0, 1):  # 8 décembre un dimanche, lundi ou mardi : la fête se termine le 8
        return h - datetime.timedelta(days=3), h
    return h, h + datetime.timedelta(days=3)


REGLES = {'jep': _jep, 'fdl': _fdl}


def prochaines(data, adm, recurrents, today=None, horizon=330):
    today = today or datetime.date.today()
    titres = {str(i.get('t', '')).strip().lower() for i in data.get('items', [])}
    titres |= {str(n.get('t', '')).strip().lower() for n in (adm.get('a') or []) if isinstance(n, dict)}
    ajouts = []
    for r in recurrents or []:
        f = REGLES.get(r.get('regle'))
        if not f:
            continue
        for y in (today.year, today.year + 1):
            a, b = f(y)
            t = f"{r['nom']} {y}"
            if b < today or (a - today).days > horizon or t.lower() in titres:
                continue
            it = dict(id=f'{t}|{a.isoformat()}', t=t, l=r['l'], v=r['v'], tg=r.get('tg') or ['Évènement'], a=a.isoformat(), b=b.isoformat(),
                      px=r.get('px', 'Gratuit'), du='N/A', pg=r.get('pg', ''), re=(r.get('re', '') + f" Dates prévues : du {a.day} au {b.day} {MOIS[b.month]} {y} (à confirmer).").strip(),
                      im=r.get('im', ''), src='', nw=1, hb=1, ev=1, ap=1, pr=1 if r['v'] == 'Paris' else 0)
            if r.get('ll'):
                it['ll'] = r['ll']
            data['items'].append(it); titres.add(t.lower()); ajouts.append(t)
            break                 # une seule édition à venir à la fois
    return ajouts


MOIS = ['', 'janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
