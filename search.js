'use strict';
/* search over every card: small files by the first two letters of a word say which cards have it, and the cards themselves come in when they're shown */
(()=>{
const{$,el,norm,load,np,UP,index,best}=CE,p=new URLSearchParams(location.search),q0=(p.get('q')||'').trim(),out=$('#out'),say=$('#say'),pick=$('#in'),tops=$('#tops'),PER=48,CH=300;
const STOP=new Set(['the','of','a','an','and','by','in','to','no','on','from','with']);let META=null,W={},C={},list=[],shown=0,busy=false;
window.QM=d=>{const s=atob(d.f);d.has=n=>s.charCodeAt(n>>3)>>(n&7)&1;META=d};window.QW=(k,d)=>{W[k]=d};window.QC=(n,u,l)=>{C[n]=l.map(r=>({i:r[0],t:r[1],j:r[2],s:r[3],w:r[4],u:u[r[5]],f:r[6],m:r[7]}))};
const runs=s=>s.match(/[0-9a-z]+|[\u3400-\u9fff々]+|[\u30a1-\u30ff\u3099\u309a]+|[\u3041-\u3098\u3099\u309a]+/g)||[],key=t=>/^[0-9a-z]/.test(t)?t.slice(0,2):'j'+String(t.codePointAt(0)%64).padStart(2,'0');
const put=(b,s)=>{let at=-1;for(const x of s.split('.')){const[d,n]=x.split('-');at+=parseInt(d,36);const e=n?parseInt(n,36):1;for(let i=0;i<e;i++)b[at+i]=1;at+=e-1}};
const hubOf=n=>{let a=0,b=META.h.length-1;while(a<b){const m=(a+b+1)>>1;if(META.h[m][0]<=n)a=m;else b=m-1}return a};
const bits=async t=>{const b=new Uint8Array(META.n),k=key(t);if(/^[0-9a-z]$/.test(t))return null;META.h.forEach((h,i)=>{if((' '+h[3]).includes(/^[0-9a-z]/.test(t)?' '+t:t))b.fill(1,h[0],i+1<META.h.length?META.h[i+1][0]:META.n)});
 if(META.w.includes(k)){if(!W[k])await load('q/w/'+k+'.js');for(const w in W[k])if(w.startsWith(t))put(b,W[k][w])}return b};
const tile=c=>el('a',{class:'t',href:UP+c.u+'#'+encodeURIComponent(c.i),style:'--m:'+(c.m||200)},el('span',{class:'ph'},c.f?el('img',{src:UP+c.f,alt:'',loading:'lazy',decoding:'async'}):np()),el('span',{class:'tx'},...[el('b',{},c.t),c.s&&el('small',{},c.s),c.j&&el('i',{lang:'ja'},c.j),el('em',{},c.w)].filter(Boolean)));
const more=async()=>{if(busy||shown>=list.length)return;busy=true;const part=list.slice(shown,shown+PER),need=[...new Set(part.map(n=>Math.floor(n/CH)))].filter(n=>!C[n]);try{await Promise.all(need.map(n=>load('q/c/'+n+'.js')))}catch{say.textContent='Some cards didn’t load. Try again.';busy=false;return}out.append(...part.map(n=>tile(C[Math.floor(n/CH)][n%CH])));shown+=PER;busy=false;$('#more').hidden=shown>=list.length};
const run=async()=>{const q=$('#q').value.trim();out.replaceChildren();tops.replaceChildren();shown=0;list=[];$('#more').hidden=true;$('#lab').hidden=true;if(!q){say.textContent='Type a series, a character, a card name or a number. Japanese works too.';return}
 say.textContent='Looking…';document.title='“'+q+'” | '+document.title.split(' | ').pop();try{await Promise.all([index(),META?0:load('q/m.js')])}catch{say.textContent='The search didn’t load. Try again.';return}
 const code=!["2692971", "2739194", "2783746", "2811133", "2858189", "2034160", "2035332", "2042767", "2056772", "2041116", "2063083", "36820", "36783", "45603", "2018658", "2027010"].includes(q)&&(/^(110-?)?\d{4,6}$/.test(q)||/^SPB-?T-?\d+$/i.test(q)||/^[A-Z0-9]{6}$/i.test(q)&&/\d/.test(q)&&/[a-z]/i.test(q));
 const pages=best(q,12).filter(x=>!x.u.startsWith('search.html'));
 const ts=runs(norm(q)).filter(t=>!STOP.has(t));let b=null;for(const t of ts){let x;try{x=await bits(t)}catch{x=null}if(!x)continue;if(!b)b=x;else for(let i=0;i<b.length;i++)b[i]&=x[i]}
 const by=new Map();let n=0;if(b)for(let i=0;i<b.length;i++)if(b[i]){n++;const h=hubOf(i);if(!by.has(h))by.set(h,[]);by.get(h).push(i)}
 const nq=norm(q),hs=[...by].sort((x,y)=>(META.h[y[0]][3]===nq)-(META.h[x[0]][3]===nq)||y[1].length-x[1].length);
 tops.append(...[code&&el('p',{},'That looks like a code or a number from the back of a card. ',el('a',{href:UP+'date-phone.html#'+encodeURIComponent(/^\d/.test(q)&&/^\d+$/.test(q)?'110-'+q:q.toUpperCase())},'See its date')),pages.length&&el('p',{class:'az'},pages.map(x=>el('a',{href:UP+x.u,title:x.w},x.t)))].filter(Boolean));
 say.textContent=n?n.toLocaleString('en-US')+(n===1?' card':' cards')+(by.size>1?' from '+by.size+' series and people':''):'No card matches that. Try fewer words, or the Japanese name.';
 $('#lab').hidden=n<2;$('#lb').hidden=by.size<2;pick.replaceChildren(el('option',{value:''},'Everything'),...hs.slice(0,150).map(([h,l])=>el('option',{value:META.h[h][1]},META.h[h][2]+' ('+l.length+')')));const want=pick.dataset.w;if(want&&hs.some(x=>META.h[x[0]][1]===want))pick.value=want;pick.dataset.w='';
 const set=()=>{const v=pick.value;const l=hs.filter(x=>!v||META.h[x[0]][1]===v).flatMap(x=>x[1]);list=[...l.filter(META.has),...l.filter(n=>!META.has(n))];out.replaceChildren();shown=0;more()};pick.onchange=set;if(n)set()};
$('#q').value=q0;pick.dataset.w=p.get('in')||'';$('#more').onclick=more;new IntersectionObserver(e=>{if(e[0].isIntersecting)more()},{rootMargin:'700px'}).observe($('#more'));run();
})();
