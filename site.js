'use strict';
/* one script for every page: the menus, the search box, finding a card on a page, and the card window */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,a,...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a||{})){if(v==null||v===false)continue;if(n.startsWith('on'))e[n]=v;else e.setAttribute(n,v===true?'':v)}e.append(...k.flat(9).filter(x=>x!=null&&x!==''&&x!==false&&x!==0));return e};
const me=document.currentScript.getAttribute('src'),UP=me.split('site.js')[0],VER=me.split('?')[1]||'',main=$('main');
const norm=t=>t.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’'`.!?★☆♪♡♥]/g,'').replace(/[\s‐‑–—\-·・:：,、/&]+/g,' ').trim();
const loads={},load=f=>loads[f]||(loads[f]=new Promise((ok,no)=>{const s=el('script',{src:UP+f+'?'+VER});s.onload=()=>ok();s.onerror=()=>{delete loads[f];s.remove();no(new Error(f))};document.head.append(s)}));
const np=()=>el('span',{class:'np',role:'img','aria-label':'Picture not available'});
/* words with links in them are written as {{text|address}} */
const txt=t=>String(t).split(/(\{\{.+?\|.+?\}\})/).map(x=>{const m=/^\{\{(.+?)\|(.+?)\}\}$/.exec(x);return m?el('a',{href:/^https?:/.test(m[2])?m[2]:UP+m[2]},m[1]):x});
const keep={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
window.CE={$,$$,el,norm,load,np,txt,UP,keep};

/* menus: one open at a time */
const drops=$$('.drop');for(const d of drops)d.addEventListener('toggle',()=>{if(d.open)for(const o of drops)if(o!==d)o.open=false});
document.addEventListener('click',e=>{for(const d of drops)if(d.open&&!d.contains(e.target))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const d of drops)if(d.open){d.open=false;$('summary',d).focus()}});
const here=$('#kinds [aria-current]');if(here&&here.parentNode.scrollWidth>here.parentNode.clientWidth)here.parentNode.scrollLeft=here.offsetLeft-60;

/* the search box: series, people, characters and sets show up as you type */
const q=$('#q'),sf=$('#sf');let I=null,sug=null,at=-1;
window.QI=d=>{I=[];const add=(l,f)=>{for(const r of l){const o=f(r);o.k=norm(o.t+' '+(o.j||''));I.push(o)}};
 add(d.s,r=>({t:r[0],j:r[1],u:'s/'+r[2]+'.html',n:r[3],w:'Series, '+r[3].toLocaleString('en-US')+(r[3]===1?' card':' cards'),b:4}));add(d.p,r=>({t:r[0],j:r[1],u:'p/'+r[2]+'.html',n:r[3],w:'Person, '+r[3]+(r[3]===1?' card':' cards'),b:3}));
 add(d.c,r=>({t:r[0],j:d.s[r[1]][1],u:'search.html?q='+encodeURIComponent(r[0])+'&in='+d.s[r[1]][2],n:r[2],w:d.s[r[1]][0]+', '+r[2]+' cards',b:2}));add(d.k,r=>({t:r[0],j:r[1],u:r[2],n:r[3],w:'Kind of card',b:1}));add(d.t,r=>({t:r[0],j:r[1],u:'set/'+r[2]+'.html',n:1,w:r[3]?'Set, '+r[3]:'Set',b:0}))};
const best=(v,max)=>{const w=norm(v);if(!w||!I)return[];const ws=w.split(' '),o=[];for(const x of I){if(!ws.every(y=>x.k.includes(y)))continue;const s=x.k===w?5:x.k.startsWith(w+' ')?4:x.k.startsWith(w)?3:(' '+x.k).includes(' '+w)?2:1;o.push([s*10+x.b+Math.min(3,Math.log10(x.n+1)),x])}return o.sort((a,b)=>b[0]-a[0]).slice(0,max).map(x=>x[1])};
CE.index=()=>load('q/i.js');CE.best=best;
const shut=()=>{if(sug){sug.remove();sug=null}at=-1};
const draw=()=>{const v=q.value.trim(),l=best(v,9);shut();if(!v||!I)return;sug=el('div',{class:'sug'},l.map(x=>el('a',{href:UP+x.u},el('span',{},x.t),el('i',{},x.w))),el('a',{href:UP+'search.html?q='+encodeURIComponent(v)},el('span',{},'Look for “'+v+'” on every card')));sf.append(sug)};
if(q){q.addEventListener('focus',()=>{CE.index().then(()=>{if(document.activeElement===q&&q.value)draw()}).catch(()=>{})});q.addEventListener('input',()=>{if(I)draw();else CE.index().then(draw).catch(()=>{})});
 q.addEventListener('keydown',e=>{if(!sug)return;const l=$$('a',sug);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();at=(at+(e.key==='ArrowDown'?1:-1)+l.length+1)%(l.length+1);l.forEach((a,i)=>a.classList.toggle('on',i===at))}else if(e.key==='Enter'&&l[at]){e.preventDefault();location.href=l[at].href}else if(e.key==='Escape')shut()});
 document.addEventListener('click',e=>{if(!sf.contains(e.target))shut()});sf.addEventListener('submit',e=>{if(!q.value.trim())e.preventDefault()})}

/* a card picked by chance, only from the ones with a photo: first a page (the more photos, the likelier), then the page picks one of its cards */
const chance=()=>load('rnd.js').then(()=>{const[p,n]=window.RND;let k=Math.random()*n.reduce((a,b)=>a+b,0),i=0;while(i<n.length-1&&(k-=n[i])>=0)i++;location.href=UP+p[i]+'.html#random'}).catch(()=>{});
for(const b of $$('[data-rnd]'))b.addEventListener('click',chance);

/* the cards of this page */
const D=(()=>{const s=$('#cd');if(!s)return null;const d=JSON.parse(s.textContent),un=x=>typeof x==='number'?d.s[x]:Array.isArray(x)?x.map(un):x,by={};for(const r of d.l)by[r[0]]=r;return{by,
 get:id=>{const r=by[id];if(!r)return null;const g=(i,z)=>r[i]==null?z:r[i];return{i:r[0],t:r[1],j:g(2,''),s:g(3,''),w:g(4,''),h:un(g(5,'')),p:g(6,[]).map(p=>[un(p[0]),...p.slice(1)]),d:g(7,[]).map(un),n:g(8,[]).map(un),m:g(9,0)?un(r[9]):0,c:d.c[g(10,0)]||[],q:g(11,0),who:g(12,0),l:g(13,[]),f:g(14,'')}}}})();
CE.D=D;const idOf=a=>decodeURIComponent((a.getAttribute('href')||'').slice(1));
const tiles=()=>$$('a.t[href^="#"]',main).filter(a=>D&&D.by[idOf(a)]&&!a.closest('[hidden]'));

/* the yellow bar: find on this page, one kind only, how many cards in a row, size of the photos */
const f=$('#f'),g=$('#g'),y=$('#y'),z=$('#z'),nn=$('#nn');
if(y||z){const R=document.documentElement;let w=0;
 /* the list shows small copies. The real photo comes in when it's shown bigger than its copy */
 const real=i=>{const a=i.closest('a.t'),r=a&&D&&D.by[idOf(a)],p=r&&r[6]&&r[6][0];if(!p||i.dataset.b)return;i.dataset.b=1;i.src=UP+p[1]};
 const check=i=>{if(R.dataset.row&&i.naturalWidth&&i.clientWidth*Math.min(devicePixelRatio,1.5)>i.naturalWidth*1.15)real(i)};
 const look=()=>{const n=y?y.value:'',k=z?+z.value:1;if(n){R.dataset.row=n;R.style.setProperty('--n',n)}else{delete R.dataset.row;R.style.removeProperty('--n')}R.style.setProperty('--k',k);if(n||k>1.2)$$('a.t[href^="#"] img',main).forEach(n?check:real)};
 const back=()=>{for(const[s,k,d]of[[y,'row',''],[z,'size','1']])if(s){const v=keep.get(k);s.value=[...s.options].some(o=>o.value===v)?v:d}look()};
 for(const[s,k]of[[y,'row'],[z,'size']])if(s)s.addEventListener('change',()=>{keep.set(k,s.value);look()});
 back();main.addEventListener('load',e=>{if(e.target.tagName==='IMG')check(e.target)},true);addEventListener('resize',()=>{clearTimeout(w);w=setTimeout(look,200)});addEventListener('pageshow',e=>{if(e.persisted)back()})}
if(f||g){let L=null;const items=()=>L||(L=$$('a.t,.ls li,.bx>.b',main).map(e=>{const a=e.matches('a')?e:$('a',e),c=D&&a&&D.by[idOf(a)]?D.get(idOf(a)):null,x=c?[c.t,c.j,c.s,c.i,c.who&&c.who.join(' '),...c.d.filter(y=>typeof y[1]==='string'&&/^(Number|Rarity|Finish|Kind|Card type|Version|Look|Variant|Code|On the|Episode|Layer|Sofmap)/.test(y[0])).map(y=>y[1].replace(/\{\{(.+?)\|.+?\}\}/g,'$1'))].join(' '):'';return[e,norm(e.textContent+' '+x),a&&a.dataset.g||'']}));
 const run=()=>{const w=f?norm(f.value).split(' ').filter(Boolean):[],k=g?g.value:'';let n=0;for(const[e,t,h]of items()){const ok=(!k||h===k)&&w.every(x=>t.includes(x));e.hidden=!ok;n+=ok}for(const s of $$('[data-sec]',main))s.hidden=!$$('a.t,.ls li,.bx>.b',s).some(e=>!e.hidden);if(nn){nn.hidden=!w.length&&!k;nn.textContent=n===1?'1 match':n.toLocaleString('en-US')+' matches'}};
 if(f)f.addEventListener('input',run);if(g)g.addEventListener('change',run);if((f&&f.value)||(g&&g.value))run()}

/* ---- the card window: front and back next to each other, a click turns the card in 3D ---- */
if(D||$('[data-z]')){
 const css="#v,#zv{max-width:none;padding:0;color:#000;overscroll-behavior:contain}#v [hidden],#zv [hidden]{display:none}#v .bar,#zv .bar{background:#fcf;border-bottom:2px solid #96c;display:flex;gap:5px;align-items:center;padding:5px 6px 5px 12px;min-width:0}#v .pos,#zv .pos{font-weight:700;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#v .bar button,#zv .bar button{min-height:40px;padding:4px 12px;flex:none}#zv .bar button{min-width:42px;padding:4px 10px}#v .go,#zv .go{background:#cfc}#v{width:min(1240px,calc(100vw - 32px));max-height:min(800px,calc(100vh - 32px));max-height:min(800px,calc(100dvh - 32px));margin:max(16px,calc(50vh - 400px)) auto auto;border:6px ridge #c9f;background:#fff;overflow:hidden}#v::backdrop{background:#336c}#v[open]{display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr) 370px}#v .bar{grid-column:1/-1;z-index:5}#v .st{min-width:0;min-height:0;background:#eef;display:flex;flex-direction:column}#v .two{flex:none;margin-top:auto;display:flex;gap:28px;justify-content:center;align-items:center;padding:20px 24px 8px;min-width:0;min-height:0;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none}#v .two.mid{margin-bottom:auto}#v .two.pile{flex-direction:column;gap:12px}#v figure{margin:0;flex:none;text-align:center}#v figure button{display:block;padding:0;border:0;line-height:0;background:#fff;outline:0;box-shadow:0 0 0 3px #fff,0 0 0 5px #96c,0 8px 22px 3px #3367;cursor:pointer;-webkit-tap-highlight-color:transparent}#v figure button:hover,#v figure button:focus-visible{box-shadow:0 0 0 3px #fff,0 0 0 7px #c39,0 8px 26px 4px #3368}#v figure img{display:block;-webkit-user-drag:none}#v figure .np,#v .gone{box-shadow:0 0 0 3px #fff,0 0 0 5px #96c;background-color:#fff}#v .gone{display:grid;place-items:center;padding:14px;color:#555}#v figcaption{margin-top:9px;font-size:17px;line-height:21px}#v .hint{margin:0 0 auto;padding:2px 12px 11px;text-align:center;font-size:15px;line-height:20px;color:#446;max-width:none}#v .strip{flex:none;margin:0;display:flex;gap:8px;padding:7px 10px;overflow-x:auto;background:#fff;border-top:2px groove #fff;justify-content:safe center}#v .strip button{flex:none;padding:3px;min-width:74px;display:grid;justify-items:center;align-content:start;gap:2px;font:400 14px/1.15 \"Times New Roman\",Times,serif;max-width:128px;cursor:zoom-in}#v .strip img{height:58px;width:auto;max-width:100px;object-fit:contain;background:#fff;pointer-events:none}#v .inf{overflow:auto;overscroll-behavior:contain;padding:16px 18px 20px;border-left:4px ridge #c9f;background:#fff}#v .ctx{font-size:16px;margin:0 0 8px}#v .inf h2{margin:0 0 6px;font-size:23px;clear:none}#v .jn{font-size:19px;line-height:1.35;margin:0 0 6px}#v .who{margin:0 0 8px;font-size:18px}#v .mk{display:table;background:#c39;color:#fff;font-weight:700;padding:2px 10px 3px;margin:0 0 10px;line-height:1.3}#v .when{font:700 23px/1.25 \"Times New Roman\",Times,serif;color:#c00;margin:0 0 2px}#v .inf p{margin-bottom:8px}#v dl{margin:14px 0;display:grid;grid-template-columns:minmax(80px,auto) minmax(0,1fr);gap:5px 14px}#v dt{color:#555}#v dd{margin:0;overflow-wrap:anywhere}#v dd p{margin:0 0 3px}#v .lk{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:15px}#zv{width:100%;height:100vh;height:100dvh;max-height:none;border:0;margin:0;background:#000;overflow:hidden}#zv[open]{display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr)}#zv .st{position:relative;min-height:0}#zv .pic{position:absolute;inset:0;overflow:hidden;touch-action:none;cursor:zoom-in;user-select:none;-webkit-user-select:none}#zv .pic.zz{cursor:grab}#zv .pic img{position:absolute;left:50%;top:50%;max-width:none;-webkit-user-drag:none;background:#fff}#zv .arr{position:absolute;top:50%;translate:0 -50%;z-index:2;width:46px;height:84px;padding:0;font-size:26px;opacity:.6}#zv .arr.l{left:8px}#zv .arr.r{right:8px}@media(max-width:980px){#v{width:calc(100vw - 16px);margin-top:8px;max-height:calc(100vh - 16px);max-height:calc(100dvh - 16px);overflow-y:auto}#v[open]{display:block}#v .bar{position:sticky;top:0}#v .bar button{padding:4px 10px}#v.lucky .luck{margin-right:auto}#v.lucky .pos{display:none}#v .two{padding:16px 12px 6px;gap:16px}#v .strip{border-bottom:2px groove #fff}#v .inf{overflow:visible;border-left:0;border-top:4px ridge #c9f;padding:12px 14px 30px}#zv .arr{width:36px;height:66px}}";let dressed=false;
 const still=()=>{const h=document.documentElement,on=$$('#v[open],#zv[open]').length>0&&matchMedia('(hover:hover)').matches;if(on===(h.style.overflow==='hidden'))return;const w=h.clientWidth;h.style.overflow=on?'hidden':'';h.style.paddingRight=on&&h.clientWidth>w?h.clientWidth-w+'px':''};
 const btn=(t,on,o={})=>el('button',{type:'button',onclick:on,...o},t),dress=()=>{if(dressed)return;dressed=true;document.head.append(el('style',{},css))};

 /* one photo on black, for mounts, wrappers and the guide: scroll, pinch or tap to zoom, drag to move it */
 let zv=null,Q={},zl=[],zn=0,Z=1,X=0,Y=0,R=0,big=null;
 const zfit=()=>{if(!big)return;const b=Q.pic.getBoundingClientRect(),[,,w,h]=zl[zn],t=R%180!==0,s=Math.min(b.width/(t?h:w),b.height/(t?w:h),4);big.style.width=w*s+'px';big.style.height=h*s+'px';zput()};
 const zput=()=>{big.style.transform=`translate(-50%,-50%) translate(${X}px,${Y}px) rotate(${R}deg) scale(${Z})`;Q.pic.classList.toggle('zz',Z>1)};
 const zoomAt=(cx,cy,k)=>{if(!big)return;const b=Q.pic.getBoundingClientRect(),px=cx==null?0:cx-b.left-b.width/2,py=cy==null?0:cy-b.top-b.height/2,n=Math.max(1,Math.min(9,Z*k)),r=n/Z;X=px-(px-X)*r;Y=py-(py-Y)*r;Z=n;if(Z===1)X=Y=0;hold();zput()};
 const hold=()=>{const b=Q.pic.getBoundingClientRect(),t=R%180!==0,w=parseFloat(big.style.width)*Z,h=parseFloat(big.style.height)*Z,mx=Math.max(0,((t?h:w)-b.width)/2+40),my=Math.max(0,((t?w:h)-b.height)/2+40);X=Math.max(-mx,Math.min(mx,X));Y=Math.max(-my,Math.min(my,Y))};
 const look=k=>{zn=(k+zl.length)%zl.length;Z=1;X=Y=R=0;const p=zl[zn];big=el('img',{alt:p[0]||'Photo',draggable:'false',src:UP+p[1]});Q.pic.replaceChildren(big);Q.pos.textContent=p[0]||'';zfit()};
 const zoom=(l,k)=>{if(!zv)makeZ();zl=l;Q.prev.hidden=Q.next.hidden=l.length<2;if(!zv.open){zv.showModal();still();history.pushState({...history.state,z:1},'')}look(k)};
 const unzoom=()=>{if(history.state&&history.state.z)history.back();else zv.close()};
 addEventListener('popstate',()=>{if(zv&&zv.open&&!(history.state&&history.state.z))zv.close()});
 const makeZ=()=>{dress();Q.pos=el('span',{class:'pos','aria-live':'polite'});Q.pic=el('div',{class:'pic'});Q.prev=btn('‹',()=>look(zn-1),{class:'arr l','aria-label':'Previous photo'});Q.next=btn('›',()=>look(zn+1),{class:'arr r','aria-label':'Next photo'});
  zv=el('dialog',{id:'zv','aria-label':'Photo'},el('div',{class:'bar'},Q.pos,btn('−',()=>zoomAt(null,null,1/1.5),{'aria-label':'Zoom out'}),btn('+',()=>zoomAt(null,null,1.5),{'aria-label':'Zoom in'}),btn('Fit',()=>{Z=1;X=Y=0;zput()}),btn('Turn',()=>{R=(R+90)%360;Z=1;X=Y=0;zfit()}),btn('Close',unzoom,{class:'go',autofocus:true})),el('div',{class:'st'},Q.pic,Q.prev,Q.next));
  document.body.append(zv);zv.addEventListener('close',still);zv.addEventListener('cancel',e=>{e.preventDefault();unzoom()});addEventListener('resize',()=>zv.open&&zfit());
  zv.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(k==='ArrowRight')look(zn+1);else if(k==='ArrowLeft')look(zn-1);else if(k==='+'||k==='=')zoomAt(null,null,1.5);else if(k==='-')zoomAt(null,null,1/1.5);else return;e.preventDefault()});
  const p=Q.pic,on=new Map();let s=null,far=false,pin=null;
  p.addEventListener('pointerdown',e=>{if(e.button)return;p.setPointerCapture(e.pointerId);on.set(e.pointerId,[e.clientX,e.clientY]);if(on.size===1){s={x:e.clientX,y:e.clientY,X,Y};far=false;pin=null}else if(on.size===2){const[a,b]=[...on.values()];pin={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:Z};far=true}});
  p.addEventListener('pointermove',e=>{if(!on.has(e.pointerId))return;on.set(e.pointerId,[e.clientX,e.clientY]);if(pin&&on.size===2){const[a,b]=[...on.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,pin.z*d/pin.d/Z);return}if(!s||pin)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;if(Math.abs(dx)+Math.abs(dy)>7)far=true;if(Z>1){X=s.X+dx;Y=s.Y+dy;hold();zput()}});
  const up=e=>{if(!on.delete(e.pointerId))return;if(on.size){s=null;return}if(pin){pin=null;return}if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y,b=big.getBoundingClientRect(),hit=e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom;s=null;if(e.type!=='pointerup')return;if(Z>1){if(!far){Z=1;X=Y=0;zput()}}else if(zl.length>1&&Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.3)look(zn+(dx<0?1:-1));else if(!far){if(hit)zoomAt(e.clientX,e.clientY,2.6);else unzoom()}};
  p.addEventListener('pointerup',up);p.addEventListener('pointercancel',up);p.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*(e.deltaMode?.05:.0018)))},{passive:false})};
 /* photos in the guide */
 main.addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b)return;const l=$$('[data-z]',b.closest('.gal')||main),wh=x=>{const i=$('img',x);return[i&&i.naturalWidth||600,i&&i.naturalHeight||600]};zoom(l.map(x=>[x.dataset.l||'',x.dataset.z,...(x.dataset.s?x.dataset.s.split('x').map(Number):wh(x))]),l.indexOf(b))});

 if(D){
 let v=null,P={},order=[],cur=null,card=null,duo=[],slid=false,luck=false;
 const make=()=>{dress();P.pos=el('span',{class:'pos','aria-live':'polite'});P.two=el('div',{class:'two'});P.hint=el('p',{class:'hint'},(matchMedia('(hover:hover)').matches?'Click':'Tap')+' a picture to turn the card in 3D.');P.strip=el('div',{class:'strip'});P.inf=el('div',{class:'inf',tabindex:'-1'});
  P.prev=btn('Previous',()=>step(-1),{title:'Left arrow key'});P.next=btn('Next',()=>step(1),{title:'Right arrow key'});P.luck=btn('Random',chance,{class:'luck',title:'Another card by chance',hidden:true});P.bar=el('div',{class:'bar'},P.pos,P.luck,P.prev,P.next,btn('Close',()=>close(),{class:'go',autofocus:true}));
  v=el('dialog',{id:'v','aria-labelledby':'vt'},P.bar,el('div',{class:'st'},P.two,P.hint,P.strip),P.inf);document.body.append(v);
  v.addEventListener('close',still);v.addEventListener('cancel',e=>{e.preventDefault();close()});
  /* a click next to the window closes it */
  let out=false;const beside=e=>{const b=v.getBoundingClientRect();return e.target===v&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)};v.addEventListener('pointerdown',e=>{out=beside(e)});v.addEventListener('click',e=>{if(out&&beside(e))close()});
  v.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(k==='ArrowRight')step(1);else if(k==='ArrowLeft')step(-1);else if((k==='ArrowDown'||k==='ArrowUp')&&P.inf.scrollHeight>P.inf.clientHeight+1)P.inf.scrollBy({top:k==='ArrowDown'?70:-70});else return;e.preventDefault()});
  P.inf.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||a.target)return;const u=new URL(a.href);if(u.pathname===location.pathname&&u.hash&&D.by[decodeURIComponent(u.hash.slice(1))]){e.preventDefault();history.replaceState(history.state,'',u.hash);show(decodeURIComponent(u.hash.slice(1)))}});
  /* a finger moved sideways goes to the next card */
  let s=null;const t=P.two;t.addEventListener('pointerdown',e=>{slid=false;s=e.isPrimary&&e.pointerType!=='mouse'?[e.clientX,e.clientY]:null});t.addEventListener('pointermove',e=>{if(!s||!e.isPrimary)return;const dx=e.clientX-s[0];if(Math.abs(dx)>8&&order.length>1){slid=true;t.style.transform=`translateX(${dx*.5}px)`}});
  const up=e=>{if(!s||!e.isPrimary)return;const dx=e.clientX-s[0],dy=e.clientY-s[1];s=null;t.style.transform='';if(e.type==='pointerup'&&Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.3)step(dx<0?1:-1)};t.addEventListener('pointerup',up);t.addEventListener('pointercancel',up);
  addEventListener('resize',fit)};
 /* both pictures as big as the window lets them. On a phone, cards that lie on their side go one above the other */
 const fit=()=>{if(!v||!v.open||!duo.length)return;const px=n=>parseFloat(n)||0,wide=matchMedia('(min-width:981px)').matches,n=duo.length,s=getComputedStyle(P.two),W=P.two.clientWidth-px(s.paddingLeft)-px(s.paddingRight)-10,pile=!wide&&n>1&&W<600&&duo.some(p=>p.w>p.h);P.two.classList.toggle('pile',pile);
  const w=pile||n<2?W:(W-px(s.columnGap))/2,h=wide?Math.min(800,innerHeight-32)-12-P.bar.offsetHeight-P.hint.offsetHeight-P.strip.offsetHeight-px(s.paddingTop)-px(s.paddingBottom)-34:Math.max(180,innerHeight*(pile?.42:.62));
  for(const p of duo){const k=Math.min(w/p.w,h/p.h,p.max||2.4);p.e.style.width=Math.round(p.w*k)+'px';p.e.style.height=Math.round(p.h*k)+'px'}};
 const blank=()=>{const e=np(),q=P.tile&&$('.np.sq',P.tile);if(q)e.className='np sq';e.style.display='block';return{w:q?300:360,h:q?300:250,max:1,e,f:el('figure',{},e,el('figcaption',{},'Front'))}};
 /* the small picture from the page stands in until the big one is here */
 const shot=(p,on,say)=>{const[l,src,w,h]=p,e=el('img',{alt:l+' of '+card.t,draggable:'false'}),b=el('button',{type:'button','aria-label':l+'. '+say,onclick:()=>{if(slid)slid=false;else on()}},e),t=l==='Front'&&P.tile&&$('img',P.tile),o={w,h,e,p};if(t&&t.complete&&t.naturalWidth)e.style.background='url("'+(t.currentSrc||t.src)+'") center/100% 100%';
  e.onload=()=>{if(duo[0]===o)ahead()};e.onerror=()=>{const g=el('span',{class:'gone'},'This photo didn’t load. Try refreshing the page.');b.replaceWith(g);o.e=g;fit()};e.src=UP+src;o.f=el('figure',{},b,el('figcaption',{},l));return o};
 const isF=p=>p[0]==='Front',isB=p=>!p[4]&&/^Back/.test(p[0]);
 const lay=()=>{const c=card,f=c.p.find(isF),b=c.p.find(isB),lone=!f&&!b&&c.p.find(p=>p[0]==='Photo'),flat=p=>()=>zoom(c.p,c.p.indexOf(p)),d3=k=>()=>turn3(k),more=c.p.filter(p=>p!==f&&p!==b&&p!==lone);
  duo=lone?[shot(lone,flat(lone),'Zoom in')]:[f?shot(f,d3(0),'Turn the card in 3D'):blank(),b&&(f?shot(b,d3(1),'Turn the card in 3D'):shot(b,flat(b),'Zoom in'))].filter(Boolean);P.two.replaceChildren(...duo.map(x=>x.f));P.hint.hidden=!f;P.two.classList.toggle('mid',!f);P.strip.hidden=!more.length;P.strip.replaceChildren(...more.map(p=>btn([el('img',{src:UP+p[1],alt:''}),p[0]],flat(p))));P.strip.scrollLeft=0};
 /* the next card and the 3D viewer are fetched while this one is being looked at */
 const ahead=()=>{const i=order.indexOf(cur),pic=(j,n)=>{const c=order[j]&&order.length>1&&D.get(order[j]);if(c)for(const p of[c.p.find(isF),c.p.find(isB)].slice(0,n))if(p)new Image().src=UP+p[1]};pic(i+1,2);pic(i-1,1);load('card-viewer.js').catch(()=>{})};
 const fill=()=>{const c=card,links=c.l.map(([t,u])=>el('a',{href:u,target:'_blank',rel:'noopener noreferrer'},t)),val=x=>Array.isArray(x)?x.map(y=>el('p',{},txt(y))):txt(x);
  P.inf.replaceChildren(...[c.c.length&&el('p',{class:'ctx'},c.c.map(([t,u],i)=>[i?' › ':'',u?el('a',{href:UP+u},t):t])),el('h2',{id:'vt',lang:!c.j&&/[\u3040-\u9fff]/.test(c.t)?'ja':null},c.t),c.j&&el('p',{class:'jn',lang:'ja'},c.j),c.q&&el('p',{class:'soft small'},'The reading of this name isn’t confirmed.'),c.s&&el('p',{},c.s),c.who&&el('p',{class:'who'},el('b',{},c.who[0]),' ',c.who[1]&&el('span',{lang:'ja'},c.who[1])),c.m&&el('span',{class:'mk'},c.m[1]==='Not confirmed'?c.m[0]+': not confirmed':c.m[0]+' '+c.m[1]),c.w&&el('p',{class:'when'},c.w),c.h&&el('p',{class:'soft small'},txt(c.h)),c.n.map(x=>el('p',{},txt(x))),c.d.length&&el('dl',{},c.d.map(([a,b])=>[el('dt',{},a),el('dd',{},val(b))])),links.length&&el('p',{class:'lk'},links)].flat(9).filter(Boolean));P.inf.scrollTop=0};
 const show=id=>{const c=D.get(id);if(!c)return;if(!v)make();cur=id;card=c;if(!v.open||!order.includes(id)){order=[...new Set(tiles().map(idOf))];if(!order.includes(id))order=[id]}P.tile=tiles().find(a=>idOf(a)===id);P.pos.textContent=order.length>1?(order.indexOf(id)+1).toLocaleString('en-US')+' of '+order.length.toLocaleString('en-US'):'';P.prev.hidden=P.next.hidden=order.length<2;P.luck.hidden=!luck;v.classList.toggle('lucky',luck);
  lay();fill();if(!v.open){v.showModal();still()}v.scrollTop=0;fit()};
 const step=d=>{if(order.length<2)return;const id=order[(order.indexOf(cur)+d+order.length)%order.length];history.replaceState(history.state,'','#'+encodeURIComponent(id));show(id)};
 const hide=()=>{if(v&&v.open)v.close();const a=P.tile;if(a&&a.isConnected){const b=a.getBoundingClientRect();if(b.top<0||b.bottom>innerHeight)a.scrollIntoView({block:'center'});a.focus({preventScroll:true})}};
 const close=()=>{if(history.state&&history.state.v)history.back();else{history.replaceState(null,'',location.pathname+location.search);hide()}};
 /* k is the side that was clicked. If the 3D viewer can't load, the photo opens flat */
 const turn3=k=>{const c=card,f=c.p.find(isF),b=c.p.find(isB);load('card-viewer.js').then(()=>{if(card!==c||!v.open)return;const[,,w,h]=f,r=/^PP\d/.test(c.i)?0:5*Math.min(w,h);openCardViewer({front:UP+f[1],back:b?UP+b[1]:'',backLabel:b?b[0]:'',side:k,title:c.t,record:{i:c.i,f:c.f,fi:c.f},finishLabel:c.f,corner:(r/w).toFixed(2)+'% / '+(r/h).toFixed(2)+'%'})}).catch(()=>zoom(c.p,c.p.indexOf(k?b:f)))};
 main.addEventListener('click',e=>{const a=e.target.closest('a.t[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;const id=idOf(a);if(!D.by[id])return;e.preventDefault();history.pushState({v:1},'','#'+encodeURIComponent(id));show(id)});
 const anyone=()=>{const l=Object.keys(D.by).filter(i=>{const p=D.get(i).p[0];return p&&isF(p)});return l[Math.floor(Math.random()*l.length)]};
 const sync=()=>{let id=decodeURIComponent(location.hash.slice(1));if(id==='random'&&(id=anyone())){luck=true;history.replaceState(history.state,'','#'+encodeURIComponent(id))}if(id&&D.by[id]){if(cur!==id||!v||!v.open)show(id)}else if(v&&v.open)hide()};addEventListener('popstate',sync);addEventListener('hashchange',sync);sync();
 }
}
/* the pixel letters for the Japanese text come last, so they never hold up a photo */
const jp=()=>{if(!/[\u3040-\u9fff]/.test(document.body.textContent))return;load('f.js').catch(()=>{})};
if(document.readyState==='complete')setTimeout(jp,300);else addEventListener('load',()=>setTimeout(jp,300));
})();
