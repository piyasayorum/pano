# Hazir kopyanin stilini, sayfanin kendi yazisi icinde kullanilacak bicime cevirir (.pys kutusu)
import re
def bol(q): # virgülleri parantez dışında böl
    o=[];d=0;s=''
    for c in q:
        if c=='(':d+=1
        if c==')':d-=1
        if c==',' and not d:o.append(s);s=''
        else:s+=c
    return o+[s]
def onek(q):
    q=q.strip()
    q=q.replace(":host([data-tema='acik'])",".pys.pys[data-tema='acik']")
    if q.startswith(':host'): return q.replace(':host','.pys.pys',1)
    if q.startswith('.pys.pys'): return q
    return '.pys.pys '+q
def css(c):
    o='';i=0
    while i<len(c):
        j=c.find('{',i)
        if j<0:break
        b=c[i:j].strip()
        d=1;k=j+1
        while d: d+={'{':1,'}':-1}.get(c[k],0);k+=1
        g=c[j+1:k-1]
        if b.startswith('@media'):o+=b+'{'+css(g)+'}'
        elif b.startswith('@'):o+=c[i:k]
        else:o+=','.join(onek(q) for q in bol(b))+'{'+g+'}'
        i=k
    return o
def yazi_css(mod, c):
    c=re.sub(r'[^{}]*:not\(:has\(#miniKart\)\)[^{}]*\{[^}]*\}','',c)
    if mod!='vitrin': c=c.replace('#miniKart','#miniKartB')
    return '.pys.pys{white-space:normal;letter-spacing:normal;word-spacing:normal;word-break:normal;overflow-wrap:normal;text-transform:none;font-size:16px;font-weight:400;font-style:normal;width:100%}.pys.pys :where(*:not(svg):not(svg *)){all:revert}.pys:not(.taze) b,.pys:not(.taze) em,.pys:not(.taze) strong{opacity:.35}'+css(c)
