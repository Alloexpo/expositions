import json,os,re,hashlib,base64,io,sys,unicodedata
from PIL import Image,ImageOps
import numpy as np
Image.MAX_IMAGE_PIXELS=None
O='/tmp/claude-0/oeu/';D=json.load(open('/tmp/claude-0/data.json'));R,M=json.load(open(O+'meta.json'));MU=json.load(open('mus.json'));OLD=json.load(open('expos4.json'));EX={x['id']:x for x in json.load(open('/home/claude/expositions/retro/expos.json'))} if isinstance(json.load(open('/home/claude/expositions/retro/expos.json')),list) else {}
if EX:json.dump({k:[v['ob'],v['d']] for k,v in EX.items()},open('ob7.json','w'),ensure_ascii=False)
OB=json.load(open('ob7.json'))
rows={l.split('|')[0]:l.rstrip('\n').split('|')[2] for l in open(O+'final.txt')}
OV={}
for l in open(O+'ov.txt'):
    p=l.rstrip('\n').split('|');OV[p[0]]=p[1:]
OV2={'Une journée':(0,0,'1739',0),'Au cœur de la Provence':(0,0,'vers 1904-1906','Collection Pearlman, Princeton'),'Guggi':(0,0,0,'Musée du Prado, Madrid'),'Invitation à Daniel':(0,0,'vers 1915','Neue Pinakothek, Munich'),"L'Eau primordiale":(0,0,'vers 1563','Musée Boijmans Van Beuningen, Rotterdam'),'La marine et les':('L’Entrée du port de Marseille',0,'1754','Musée du Louvre, Paris'),'Matisse':(0,0,0,'Musée de l’Ermitage, Saint-Pétersbourg'),'Monet, peindre':('La Cathédrale de Rouen',0,'1894','The Metropolitan Museum of Art, New York'),'Passé antérieur':(0,0,'1758','Musée du Louvre, Paris'),'Stan Douglas':(0,0,0,'Kunsthalle, Mannheim'),'Zeus. Chef':(0,0,'1801','Château de Malmaison'),'Leandro Erlich':(0,0,0,'Eau-forte, Rome'),'Magellan':(0,0,0,'Gravure, Anvers'),'Zadkine':(0,0,'1916','Art Institute of Chicago'),'Julio González':(0,0,'1917','The Metropolitan Museum of Art, New York'),'Le Trésor retrouvé':('L’Entrée d’Alexandre dans Babylone','Charles Le Brun','1665','Musée du Louvre, Paris'),'Silla':('Collier de cristal et de pierres','Corée, royaume de Silla','VIIIe siècle','The Cleveland Museum of Art'),'Au Mali':(0,0,'XXe siècle','The Cleveland Museum of Art'),'Beyond our Horizons':(0,0,0,'Rijksmuseum, Amsterdam'),'Regards croisés':(0,0,'1891-1892',0),'La Caverne du Pont':(0,0,'1786',0),'Joyaux dynastiques':('Napoléon Ier sur le trône impérial',0,0,0)}
NOB={'Passé antérieur':('marbre','Fragment de marbre, complété de mémoire'),'Rodin selon':('lettre','Lettre à un jeune sculpteur'),'William Thorn':('crayon','Crayon lithographique, un peu oublié'),"Éloge de l'ombre":('bougie','Bougie soufflée à Versailles'),'Papillons':('loupe','Loupe à papillons'),'Marseille, porte':('longuevue','Longue-vue tournée vers le large'),'Félins':('panthere','Grand chat, petites pattes'),'Céramiques':('pot','Vase à fleur de peau'),'Blackground':('palmier','Palmier des mornes'),'Tremblez':('chaudron','Chaudron bordelais, encore tiède'),'Nuit des Lumières':('lumignon','Reflet de la place de la Bourse'),'We Will':('casque','Casque de survie, taille unique')}
CROP=json.load(open('crop7.json')) if os.path.exists('crop7.json') else {}
def trim(im,k):
    a=np.asarray(im.convert('RGB')).astype(float);h,w=a.shape[:2];c=[0,0,0,0]
    for i,(n,g) in enumerate([(w,lambda j:a[:,j]),(h,lambda j:a[j]),(w,lambda j:a[:,w-1-j]),(h,lambda j:a[h-1-j])]):
        ref=g(1).mean(0);j=0
        while j<n*.13 and g(j).std(0).max()<16 and abs(g(j).mean(0)-ref).max()<16:j+=1
        nx=np.mean([g(min(n-1,j+q)).mean(0) for q in(3,5,7)],0);c[i]=(j+2)/n if 1<j<n*.12 and abs(nx-ref).max()>(20 if j<n*.06 else 60) else 0
    if k in CROP:c=[max(x,y) for x,y in zip(c,CROP[k])] if CROP[k][0]>=0 else [max(0,v) for v in CROP[k]]
    e=.004;L,T,Rr,B=[x+e for x in c];return im.crop((round(L*w),round(T*h),round((1-Rr)*w),round((1-B)*h))),c
def web(im,k,out):
    if k=='Q4388208':
        from PIL import ImageDraw
        n=Image.new('RGB',im.size,'#7a5a26');mk=Image.new('L',im.size,0);w,h=im.size;ImageDraw.Draw(mk).ellipse((w*.012,h*.012,w*.988,h*.988),fill=255);n.paste(im,(0,0),mk);im=n
    im,c=trim(im,k);im.thumbnail((900,900) if max(im.size)/min(im.size)<2 else (1200,1200),Image.LANCZOS);im.save(out,'WEBP',quality=76,method=6);return im.size[0]/im.size[1],c
ap=lambda s:s.replace("'",'’')
def main(OUT):
    os.makedirs(OUT+'/img',exist_ok=True);L=[];miss=[];log=[]
    def art(p,q,im=None):
        f=O+'raw/'+q
        if not os.path.exists(f):miss.append((p,q));return None
        m=M.get(q,{});o=[v or '' for v in OV.get(p,['','','',''])];o=[x if x and x!='@' else '' for x in o]
        o2=OV2.get(p,(0,0,0,0));o=[b or a for a,b in zip(o,o2)]
        yr=re.findall(r'(\d+)p(\d+)',m.get('ds',''));y=o[2] or (yr[0][0] if yr and yr[0][1] in('9','10') else '')
        c=o[1] or m.get('c','');c={'Vassily Kandinsky':'Vassily Kandinsky','Auguste Renoir':'Pierre-Auguste Renoir'}.get(c,c)
        mu=(m.get('mu') or 'EN:'+m.get('mue','')).split('/')[0];mu=o[3] or MU.get(mu)
        if not mu or not y or not c:log.append((p,c,y,m.get('mu'),m.get('mue')))
        r,cc=web(ImageOps.exif_transpose(Image.open(f)).convert('RGB'),q,f'{OUT}/img/{q}.webp')
        if max(cc)>0:log.append(('trim',p,q,[round(v,3) for v in cc]))
        t=o[0] or m.get('fr') or m.get('en','?');t=t[0].upper()+t[1:]
        return dict(t=ap(t),d=ap(f'{c}, {y}' if y else c).replace('Vélasquez','Velázquez'),m=ap(mu or ''),r=round(r,3),im=f'img/{q}.webp')
    V={r['cle']:r for r in json.load(open('/tmp/claude-0/vrai/tout.json'))};IM=json.load(open('/tmp/claude-0/vrai/imgt.json'));AFF={'Sebastião Salgado','Momies'};SAUF={"IA, l'exposition"}
    from PIL import ImageDraw
    for e in D:
        if e['t'] in SAUF:continue
        e['im']=IM.get(e['id'],e['im'])
        y=dict(id=e['id'],t=e['t'],l=e['l'],v=e['v'],a=e['a'],b=e['b'],g=e['g'],im=e['im'])
        if e['pr']:y['pr']=1
        if e['nat']:y['nat']=1
        if not e['im']:y['svg']=e['svg'];log.append(('SANS IMAGE',e['t']))
        p=next((k for k in rows if e['t'].startswith(k)),None);k=hashlib.sha1(e['id'].encode()).hexdigest()[:10];r=V.get(k)
        ob=OB.get(e['id'])
        if ob:y['ob'],y['d']=ob
        else:
            n=next(v for q,v in NOB.items() if e['t'].startswith(q));y['ob']=list(n);mm=re.search(r'(\d+) ?h(?: ?(\d+))?',e['du'] or '');y['d']=int(mm[1])*60+int(mm[2] or 0) if mm else 60
        if r and r['statut']=='ok' and e['t'] not in AFF:
            im=ImageOps.exif_transpose(Image.open('/tmp/claude-0/vrai/raw/'+k)).convert('RGB')
            if e['t'].startswith('Fragonard, 100'):
                n=Image.new('RGB',im.size,'#7a5a26');mk=Image.new('L',im.size,0);w,h=im.size;bx=ImageOps.invert(im.convert('L')).point(lambda v:255 if v>14 else 0).getbbox();ImageDraw.Draw(mk).ellipse((bx[0]+4,bx[1]+4,bx[2]-4,bx[3]-4),fill=255);n.paste(im,(0,0),mk);im=n.crop(bx)
            q,cc=web(im,k,f'{OUT}/img/{k}.webp');y['w']=dict(t=ap(r['titre']),d=ap(', '.join(x for x in(r['auteur'],r['date']) if x)),m=ap(r['lieu']),r=round(q,3),im=f'img/{k}.webp',c=ap(r['credit']))
        elif r and r['statut']!='garder':
            f=e['im'];assert f.startswith('img/'),(e['t'],f)
            z=Image.open('/home/claude/expositions/'+f).size;y['w']=dict(t='L’affiche de l’exposition',d='',m='',r=round(z[0]/z[1],3),im='../'+f,p=1)
        elif p:y['w']=art(p,R[p])
        else:
            o=next(x for x in OLD if x['t']==e['t'])['w'];k='K'+hashlib.sha1(e['id'].encode()).hexdigest()[:8];r,cc=web(Image.open(io.BytesIO(base64.b64decode(o['im']))).convert('RGB'),k,f'{OUT}/img/{k}.webp')
            y['w']=dict(t=o['t'].replace('Borreguillo (Petit mouton)','Agnus Dei'),d=o['d'],m=o['m'],f=o['f'],r=round(r,3),im=f'img/{k}.webp')
        L.append(y)
    DU={'neo':('En volume !','Q18222055'),'imp':('Histoires de paysages','Q328523'),'rom':('_r','Q311243'),'rea':('_g','Q1368055'),'exp':('_e','Q45585'),'art':('_k','Q698487'),'fau':('Matisse','Q164517'),'abs':('Kandinsky. Face','Q19609199')}
    OV['_r']=['Le Voyageur au-dessus de la mer de nuages','','vers 1817',''];OV['_g']=['','','1857',''];OV['_e']=['','','1889',''];OV['_k']=['','','1907-1908','']
    du={k:art(*v) for k,v in DU.items()}
    crests=json.load(open('/tmp/claude-0/crests.json'))
    PL=json.load(open('/tmp/claude-0/vrai/plus.json')) if os.path.exists('/tmp/claude-0/vrai/plus.json') else {}
    for i,q in PL.items():
        if q.get('src'):
            k='P'+hashlib.sha1(i.encode()).hexdigest()[:8];z,cc=web(ImageOps.exif_transpose(Image.open(q.pop('src'))).convert('RGB'),k,f'{OUT}/img/{k}.webp');q['w'].update(r=round(z,3),im=f'img/{k}.webp')
    json.dump({'x':L,'plus':PL,'duel':du,'bl':crests},open(OUT+'/expos.json','w'),ensure_ascii=False,separators=(',',':'))
    print('manque',len(miss),miss);[print(x) for x in log];return miss
if __name__=='__main__':main(sys.argv[1])
