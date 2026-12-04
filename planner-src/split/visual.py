# B9 visual clean-up: one text family plus the display face, a 7-step type scale, four weights, three radii plus
# pills, flat surfaces (gradients only on card art), one shadow, five z-index layers, one easing curve, a 4 px grid.
import re,sys
p='shell.html'; s=open(p,encoding='utf8').read()
SCALE=[12,14,16,18,20,24,30]
def fsize(v):
    v=float(v)
    if v>=36: return v
    best=min(SCALE,key=lambda x:(abs(x-v),-x))
    return best
def px(v):
    v=float(v)
    if v<=2: return v
    return 4*round(v/4+1e-9) if v%4 else v
def num(v): return ('%g'%v)
CARD_ART=re.compile(r'\.(art\b|metal|chip-ic|cc|cface|card-face|cardart|cart|cg-|h2c|pop-i \.c|hero2-art|vd-top|cc-|ccard|minicard|flip|slide)',re.I)
def split_layers(v):
    out=[];depth=0;cur=''
    for ch in v:
        if ch=='(':depth+=1
        if ch==')':depth-=1
        if ch==',' and depth==0: out.append(cur);cur=''
        else: cur+=ch
    out.append(cur); return out
def fix_decls(sel,decls):
    out=[]
    for d in decls.split(';'):
        if ':' not in d: out.append(d); continue
        prop,val=d.split(':',1); P=prop.strip().lower()
        if P=='font-size': val=re.sub(r'(?<![\d.])(\d+(?:\.\d+)?)px',lambda m:num(fsize(m.group(1)))+'px',val)
        elif P=='font-weight': val=re.sub(r'\b(\d{3})\b',lambda m:{'550':'500','650':'600','800':'700','900':'700','300':'400'}.get(m.group(1),m.group(1)),val)
        elif P=='border-radius' and not CARD_ART.search(sel):
            def r(m):
                v=float(m.group(1))
                if v==0 or v>=99: return m.group(0)
                return ('8' if v<=10 else '12' if v<=13 else '16')+'px'
            if '%' not in val and 'cqi' not in val: val=re.sub(r'(?<![\d.])(\d+(?:\.\d+)?)px',r,val)
        elif P=='z-index':
            def z(m):
                v=int(m.group(1))
                if v<=0: return m.group(0)
                return str(1 if v<10 else 10 if v<40 else 50 if v<70 else 100 if v<200 else 1000)
            val=re.sub(r'(-?\d+)',z,val)
            if '.coach-tip' in sel: val='101'
        elif P in('background','background-image') or (P.startswith('--') and 'gradient' in val and P not in('--mask',)):
            keep = CARD_ART.search(sel) or 'mask' in P or 'repeating-' in val or re.search(r'select|chev|caret|arrow',sel,re.I) or re.search(r'\)\s*[^,;]*/\s*\d',val)
            if 'gradient(' in val and not keep:
                layers=split_layers(val)
                glow=any(re.search(r'transparent|color-mix|rgba\([^)]*,\s*\.?\d*\.?\d+\s*\)',L) and 'gradient(' in L for L in layers)
                solid=[L for L in layers if 'gradient(' not in L]
                if glow or solid:
                    # decorative glow or sheen: drop it, keep any flat layer underneath
                    val=' '+(solid[-1].strip() if solid else ('transparent' if P.startswith('--') else 'none'))
                else:
                    m=re.search(r'(#[0-9a-fA-F]{3,8}|rgb\([^)]*\)|var\(--[a-z0-9-]+\))',val)
                    col=m.group(1) if m else 'transparent'
                    val=' '+(col if P!='background-image' else 'none')
                    if P=='background-image' and m: out.append('background-color:'+col)
        elif P=='box-shadow':
            if 'inset' not in val and val.strip()!='none' and not re.match(r'\s*0 0 0 ',val):
                val='var(--sh)'
        elif P in('transition','animation','transition-timing-function','animation-timing-function'):
            val=re.sub(r'\bease-in-out\b|\bease-out\b|\bease-in\b|\bease\b|cubic-bezier\([^)]*\)','var(--ease)',val)
        elif P in('padding','margin','gap','row-gap','column-gap','padding-top','padding-bottom','padding-left','padding-right','margin-top','margin-bottom','margin-left','margin-right','padding-block','padding-inline','margin-block','margin-inline'):
            val=re.sub(r'(?<![\d.])(\d+(?:\.\d+)?)px',lambda m:num(px(m.group(1)))+'px',val)
        out.append(prop+':'+val)
    return ';'.join(out)
def fix_css(css):
    # rule-by-rule, keeping @media/@supports wrappers
    return re.sub(r'([^{}]+)\{([^{}]*)\}',lambda m:m.group(1)+'{'+fix_decls(m.group(1),m.group(2))+'}',css)
def blocks(src):
    return re.sub(r'(<style[^>]*>)(.*?)(</style>)',lambda m:m.group(1)+fix_css(m.group(2))+m.group(3),src,flags=re.S)
s=blocks(s)
# tokens
s=s.replace(':root{--bg:#0B0A0F;',':root{--ease:cubic-bezier(.2,0,0,1);--sh:0 1px 2px rgba(0,0,0,.10),0 4px 12px rgba(0,0,0,.08);--bg:#0B0A0F;',1)
# fonts: Anek Latin for text, Fraunces for display and the wordmark
s=re.sub(r'https://fonts\.googleapis\.com/css2\?family=Anek\+Latin[^"]*','https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,400..700&family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap',s)
s=s.replace('--display:"Rozha One","Bodoni 72","Didot","Bodoni MT",Georgia,serif','--display:"Fraunces",Georgia,"Times New Roman",serif')
s=s.replace('--display:"Space Grotesk","Anek Latin",system-ui,sans-serif','--display:"Fraunces",Georgia,serif')
s=s.replace('--sans:"Space Grotesk","Anek Latin",system-ui,sans-serif','--sans:"Anek Latin",system-ui,sans-serif')
open(p,'w',encoding='utf8').write(s)
# ui.b.js: inline style attributes only
u=open('ui.b.js',encoding='utf8').read()
def inl(m):
    return 'style="'+fix_decls('',m.group(1))+'"'
u2=re.sub(r'style="([^"$`]*)"',inl,u)
# the planner has one look now; old saved looks (quick, easy, pro) fall back to it
a='[ "", "quick", "everyday", "pro", "easy" ].includes(e.ux) || (e.ux = "")'
assert u2.count(a)==1; u2=u2.replace(a,'e.ux = "everyday"')
open('ui.b.js','w',encoding='utf8').write(u2)
print('ok')
