
const S=[['Poster or flyer',500,1000],['Social media pack',1500,3000],['Logo design',2500,4000],['Eulogy',5000,5000],['One-page simple website',12000,12000],['Business website',25000,25000]];
const f=n=>n.toLocaleString('en-KE'),rg=(a,b)=>a===b?f(a):`${f(a)}–${f(b)}`,$=i=>document.getElementById(i);
if($('opts')){$('opts').innerHTML=S.map((s,i)=>`<label class="opt"><input type="checkbox" value="${i}"><span>${s[0]}</span><em>KSh ${rg(s[1],s[2])}</em></label>`).join('');
var up=function(){const p=[...document.querySelectorAll('#opts input:checked')].map(c=>S[c.value]);let a=0,b=0;p.forEach(s=>{a+=s[1];b+=s[2]});const r=p.length?`KSh ${rg(a,b)}`:'Nothing selected';$('total').textContent=r;
const m=`Hello Kcreatives${$('who').value?', this is '+$('who').value:''}. `+(p.length?`I’m interested in: ${p.map(s=>s[0]).join(', ')}. Estimate: ${r}.`:'I’d like to discuss a project.');
$('send').href='https://wa.me/254769061949?text='+encodeURIComponent(m)};
document.addEventListener('input',up);up();}
$('y').textContent=new Date().getFullYear();

const root=document.documentElement,tb=document.querySelector('.theme'),mq=matchMedia('(prefers-color-scheme: dark)');
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':mq.matches;
const label=()=>{if(tb)tb.textContent=isDark()?'Light mode':'Dark mode'};
if(tb)tb.addEventListener('click',()=>{root.dataset.theme=isDark()?'light':'dark';try{localStorage.setItem('kc-theme',root.dataset.theme)}catch(e){}label()});
mq.addEventListener('change',label);label();

const mb=document.querySelector('.burger'),menu=document.querySelector('nav');
const setMenu=o=>{menu.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')};
if(mb){mb.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)})}
