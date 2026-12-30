"""tools/resoudre_jetons.py — pendant une fusion (merge.conflictStyle=diff3), réunit les balises <script>/<link> en conflit et leur donne un jeton neuf.
     python tools/resoudre_jetons.py <jeton>
   Tout autre conflit est laissé tel quel et listé."""
import re,sys,subprocess
J=sys.argv[1]
def cle(l):
    m=re.search(r'(?:src|href)="([^"?]+)',l); return m.group(1) if m else None
reste=[]
for f in subprocess.check_output(['git','diff','--name-only','--diff-filter=U'],text=True,encoding='utf8').split('\n'):
    if not f: continue
    t=open(f,encoding='utf8',newline='').read(); ko=[0]
    def r(m):
        o,b,a=[x.splitlines(True) for x in m.groups()]
        if not all(cle(l) or not l.strip() for l in o+b+a): ko[0]+=1; return m.group(0)
        ko_,ka,kb=[{cle(l):l for l in x} for x in(o,a,b)]
        s=[]
        for l in o:
            k=cle(l)
            if k in kb and k not in ka: continue          # retiré par l'autre
            n=ka.get(k)
            s.append(re.sub(r'\?v=[\w-]+',"?v="+J,l) if n and n!=l and l!=kb.get(k) and n!=kb.get(k) else (n if n and l==kb.get(k) else l))
        s+=[l for l in a if cle(l) not in ko_ and cle(l) not in kb]
        return ''.join(s)
    t2=re.sub(r'<<<<<<< [^\n]*\n(.*?)\|\|\|\|\|\|\| [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',r,t,flags=re.S)
    open(f,'w',encoding='utf8',newline='').write(t2)
    if ko[0] or '<<<<<<<' in t2: reste.append(f)
    else: subprocess.check_call(['git','add',f])
print('à la main :',reste)
