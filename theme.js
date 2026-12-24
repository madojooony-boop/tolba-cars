(()=>{
const COLORS={'ذهبي':['#f2b705','#17222e'],'أزرق':['#2563eb','#fff'],'أخضر':['#0f8a5f','#fff'],'أحمر':['#c62839','#fff'],'بنفسجي':['#6d44c9','#fff']};
let p={mode:'auto',color:'ذهبي',shape:'18px',size:'16px'};
try{p={...p,...JSON.parse(localStorage.getItem('theme'))}}catch(e){}
document.head.insertAdjacentHTML('beforeend',`<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet"><style>
html{--bg:#f1f3f7;--card:#fff;--ink:#17222e;--line:#e0e4ec;color-scheme:light;background:var(--bg)}
html.dark{--bg:#0f151d;--card:#1a2430;--ink:#eef2f6;--line:#2c3a49;color-scheme:dark}
html body{background:var(--bg);color:var(--ink);font:var(--size)/1.7 Cairo,Tahoma,sans-serif;max-width:560px;margin:auto}
body h1{border:0;background:var(--accent);color:var(--on);padding:14px 18px;border-radius:var(--r);margin:0 0 14px}
body h2{border-inline-start:5px solid var(--accent);padding-inline-start:10px}
body input,body select,body button{background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:var(--r);padding:11px 14px;min-height:48px;font:inherit}
body button{font-weight:700;cursor:pointer}
body button.go,body #save,body .tabs button[aria-pressed=true]{background:var(--accent);color:var(--on);border-color:var(--accent)}
body [data-del]{color:#d64545}
body .item{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:14px;margin-bottom:12px;box-shadow:0 3px 10px #0000000f}
body a{color:inherit;font-weight:700}
body main>div p a,body>a{display:block;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px;text-align:center;text-decoration:none;margin-bottom:10px}
body .tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px}
body .tabs button{margin:0}
</style>`);
function apply(){
  const h=document.documentElement,[a,on]=COLORS[p.color]||COLORS['ذهبي'];
  h.classList.toggle('dark',p.mode=='dark'||p.mode=='auto'&&matchMedia('(prefers-color-scheme:dark)').matches);
  h.style.setProperty('--accent',a);h.style.setProperty('--on',on);h.style.setProperty('--r',p.shape);h.style.setProperty('--size',p.size);
}
apply();
addEventListener('DOMContentLoaded',()=>{
  const sel=(k,label,opts)=>`<label>${label}<select data-k="${k}">${opts.map(([v,n])=>`<option value="${v}"${p[k]==v?' selected':''}>${n}</option>`).join('')}</select></label>`;
  document.body.insertAdjacentHTML('beforeend','<details class="item"><summary>🎨 المظهر</summary>'+
    sel('mode','الوضع',[['auto','تلقائي'],['light','فاتح'],['dark','غامق']])+
    sel('color','اللون',Object.keys(COLORS).map(c=>[c,c]))+
    sel('shape','النمط',[['18px','دائري'],['8px','عادي'],['0px','مربع']])+
    sel('size','حجم الخط',[['16px','عادي'],['18px','كبير'],['20px','أكبر']])+'</details>');
  document.body.lastElementChild.onchange=e=>{p[e.target.dataset.k]=e.target.value;try{localStorage.setItem('theme',JSON.stringify(p))}catch(_){}apply()};
});
})();
