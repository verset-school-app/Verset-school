"""Construit lang/en.js et lang/es.js : contenus traduits (CTD), citations bibliques (QTD)
et jeux de mots (GD). Chargés seulement quand la langue choisie n'est pas le français."""
import json,re,random,unicodedata,subprocess,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..')
B=json.load(open(os.path.join(H,'i18n','books.json'),encoding='utf-8'))
ONE={'Jude','Philémon','2 Jean','3 Jean','Abdias'}
_L={}
def book(l,i):
    if (l,i) not in _L:_L[(l,i)]=json.load(open(os.path.join(R,'bible',l,f'{i+1:02d}.json'),encoding='utf-8'))
    return _L[(l,i)]
def norm(s):
    s=unicodedata.normalize('NFD',s.lower().replace('’',"'"));s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    return re.sub(r'[^a-z]','',s)
def parse(ref):
    m=re.match(r'^(.+?) (\d+)(?::(\d+)(?:[-–](\d+))?)?(?:[-–](\d+))?$',ref)
    if not m:return None
    b,c,v1,v2,v3=m.groups();b='Psaumes' if b=='Psaume' else b
    if b not in B:return None
    if b in ONE and v1 is None:v1,c,v2=c,'1',v3
    if v1 is None:v1='1'
    return B.index(b),int(c),int(v1),int(v2 or v1)
def quote(ref,fr,l):
    p=parse(ref)
    if not p:return None
    i,c,a,z=p;F=book('fr',i);E=book(l,i)
    if c>len(F) or c>len(E):return None
    off=0
    if B[i]=='Psaumes' and len(F[c-1])!=len(E[c-1]):
        got=norm(' '.join(F[c-1][v-1] for v in range(a,z+1) if v<=len(F[c-1])));nf=norm(fr)
        if nf[:30]==got[:30] or nf[:30] in got:off=len(F[c-1])-len(E[c-1])
    vs=[E[c-1][v-1] for v in range(a-off,z-off+1) if 0<v<=len(E[c-1]) and E[c-1][v-1].strip()]
    return ' '.join(x.strip() for x in vs) or None
def ok_place(g,w,r,c,d):
    dr,dc=(0,1) if d=='A' else (1,0);cross=0
    if (r-dr,c-dc) in g or (r+dr*len(w),c+dc*len(w)) in g:return -1
    for k,ch in enumerate(w):
        rr,cc=r+dr*k,c+dc*k;x=g.get((rr,cc))
        if x:
            if x[0]!=ch:return -1
            if d in x[1]:return -1
            cross+=1
        else:
            for nr,nc in ((rr+dc,cc+dr),(rr-dc,cc-dr)):
                if (nr,nc) in g:return -1
    return cross
def crossword(words,seed,maxs=13):
    best=None
    for t in range(4000):
        rnd=random.Random(seed*10007+t);ws=sorted(words,key=lambda x:-len(x[0])+rnd.random()*3)
        g={};pl=[];w0=ws[0];d0=rnd.choice('AD')
        for k,ch in enumerate(w0[0]):g[(0,k) if d0=='A' else (k,0)]=(ch,{d0})
        pl.append((w0,0,0,d0))
        for w in ws[1:]:
            opts=[]
            for (r,c),(ch,_) in list(g.items()):
                for k,x in enumerate(w[0]):
                    if x!=ch:continue
                    for d in 'AD':
                        sr,sc=(r,c-k) if d=='A' else (r-k,c)
                        n=ok_place(g,w[0],sr,sc,d)
                        if n>0:
                            cells=list(g)+[(sr+(k2 if d=='D' else 0),sc+(k2 if d=='A' else 0)) for k2 in range(len(w[0]))]
                            h=max(a for a,_ in cells)-min(a for a,_ in cells)+1;wd=max(b for _,b in cells)-min(b for _,b in cells)+1
                            if h<=maxs and wd<=maxs:opts.append((n*3-max(h,wd)+rnd.random(),sr,sc,d))
            if not opts:continue
            _,sr,sc,d=max(opts)
            for k,ch in enumerate(w[0]):
                key=(sr,sc+k) if d=='A' else (sr+k,sc)
                if key in g:g[key][1].add(d)
                else:g[key]=(ch,{d})
            pl.append((w,sr,sc,d))
        sc_=(len(pl),-(max(a for a,_ in g)-min(a for a,_ in g)+1)*(max(b for _,b in g)-min(b for _,b in g)+1))
        if best is None or sc_>best[0]:best=(sc_,g,pl)
        if len(pl)==len(words) and t>400:break
    _,g,pl=best
    r0=min(a for a,_ in g);c0=min(b for _,b in g);Hh=max(a for a,_ in g)-r0+1;W=max(b for _,b in g)-c0+1
    grid=[''.join(g[(r+r0,c+c0)][0] if (r+r0,c+c0) in g else '#' for c in range(W)) for r in range(Hh)]
    starts={}
    for (w,sr,sc,d) in pl:starts.setdefault((sr-r0,sc-c0),[]).append((w,d))
    num=[[0]*W for _ in range(Hh)];n=0;across=[];down=[]
    for r in range(Hh):
        for c in range(W):
            if (r,c) in starts:
                n+=1;num[r][c]=n
                for (ans,ref,clue),d in starts[(r,c)]:
                    (across if d=='A' else down).append({"n":n,"clue":clue,"ans":ans,"ref":ref,"r":r,"c":c,"len":len(ans),"d":d})
    return {"h":Hh,"w":W,"grid":grid,"num":num,"across":across,"down":down},len(pl),len(words)
def main():
    q=json.loads(subprocess.check_output(['node','-e',r'''
const fs=require("fs"),vm=require("vm");const c={console};vm.createContext(c);
for(const f of ["data.js","data2.js","refs.js","context.js","prayer.js","pbible.js"])vm.runInContext(fs.readFileSync(f,"utf8").replace(/^const /gm,"var ").replace(/^let /gm,"var "),c);
const o={};for(const x of [c.REFTXT,c.REFTXT2,c.PTXT,c.PBV])for(const k in x)o[k]=x[k];process.stdout.write(JSON.stringify(o))'''],cwd=H))
    G=json.load(open(os.path.join(H,'i18n','games.json'),encoding='utf-8'))
    os.makedirs(os.path.join(R,'lang'),exist_ok=True)
    for l in ('en','es'):
        ct=json.load(open(os.path.join(H,'i18n',f'content.{l}.json'),encoding='utf-8'))
        qt={};miss=[]
        for ref,fr in q.items():
            t=quote(ref,fr,l)
            if t:qt[ref]=t
            else:miss.append(ref)
        g=dict(G[l]);cw,np,nw=crossword(g.pop('CW'),7)
        if np!=nw:raise SystemExit(f'{l}: crossword {np}/{nw}')
        g['CWD']=cw
        js='/* Verset School : contenus en '+l+'. Fichier construit par sources/build_lang.py. */\nvar CTD='+json.dumps(ct,ensure_ascii=False,separators=(',',':'))+',QTD='+json.dumps(qt,ensure_ascii=False,separators=(',',':'))+',GD='+json.dumps(g,ensure_ascii=False,separators=(',',':'))+';\n'
        open(os.path.join(R,'lang',l+'.js'),'w',encoding='utf-8').write(js)
        print(l,'contenus',len(ct),'citations',len(qt),'manquantes',miss,'grille',cw['h'],'x',cw['w'])
if __name__=='__main__':main()
