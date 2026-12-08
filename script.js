(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];

/* nav */
const links=$('#links');
$('#burger').onclick=()=>links.classList.toggle('open');
$$('a',links).forEach(a=>a.onclick=()=>links.classList.remove('open'));
const secs=$$('main section[id]');
addEventListener('scroll',()=>{
  let cur='';secs.forEach(s=>{if(scrollY+200>=s.offsetTop)cur=s.id});
  $$('a',links).forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+cur));
},{passive:true});

/* reveal + counters */
function count(el){
  if(el.done)return;el.done=1;
  const to=+el.dataset.to,dec=+(el.dataset.dec||0),pre=el.dataset.pre||'',suf=el.dataset.suf||'',t0=performance.now();
  const f=t=>{const p=Math.min(1,(t-t0)/1600),e=1-Math.pow(1-p,4);
    el.textContent=pre+(to*e).toLocaleString('en-IN',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;
    if(p<1)requestAnimationFrame(f)};
  requestAnimationFrame(f);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');io.unobserve(e.target);
  $$('.count',e.target).forEach(count);
}),{threshold:.12});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});

/* capabilities */
const caps=[
 {t:'Production & operations modernization',d:'Turn the shop floor into a live data source instead of a daily report.',f:['Machines & sensors','Edge gateway','Production backbone','OEE dashboard'],l:['Machine telemetry over MQTT / Modbus','OEE tracking in real time','Digital job-card sequencing'],c:'Discuss production workflows'},
 {t:'Supply chain & multi-warehouse coordination',d:'One inventory truth across every location, with purchasing that triggers itself.',f:['Warehouses','Inventory sync','Reorder engine','Supplier PO'],l:['Multi-location inventory sync','MOQ-based reorder triggers','Automated PO dispatch'],c:'Discuss supply chain architecture'},
 {t:'Sales & customer revenue operations',d:'From first enquiry to shipped order without anyone re-typing anything.',f:['WhatsApp / PDF order','Parsing & validation','ERP order','Shipment alert'],l:['Quote-to-order automation','Distributor WhatsApp order intake','Automatic shipment notifications'],c:'Discuss sales automation'},
 {t:'Finance & executive management control',d:'Close faster and see the whole business from one control tower.',f:['Bank & ERP feeds','Reconciliation','Control tower','Leadership alerts'],l:['Bank-feed reconciliation','Executive control tower','Aging-debt alerts'],c:'Discuss financial systems'},
 {t:'Autonomous AI & multi-agent orchestration',d:'Agents that resolve exceptions and answer questions about your own data.',f:['Business events','Agent orchestrator','Tools & data','Human review'],l:['Exception-resolution agents','Natural-language database queries','Anomaly detection'],c:'Discuss enterprise AI agents'}
];
function showCap(i){
  const c=caps[i];
  $('#cT').textContent=c.t;$('#cD').textContent=c.d;
  $('#cF').innerHTML=c.f.map(x=>`<li>${x}</li>`).join('');
  $('#cL').innerHTML=c.l.map(x=>`<li>${x}</li>`).join('');
  $('#cC').innerHTML=c.c+' <span>→</span>';
  const p=$('#capPanel');p.style.animation='none';p.offsetHeight;p.style.animation='';
  $$('#capList li').forEach((li,k)=>li.classList.toggle('on',k===i));
}
$('#cL').className='bul';
$$('#capList li').forEach(li=>li.onclick=()=>showCap(+li.dataset.i));
showCap(0);

/* filters */
$$('#filters button').forEach(b=>b.onclick=()=>{
  $$('#filters button').forEach(x=>x.classList.toggle('on',x===b));
  $$('.svc').forEach(s=>s.classList.toggle('hide',b.dataset.f!=='all'&&s.dataset.c!==b.dataset.f));
});

/* faq */
$$('#faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('#faq details').forEach(o=>{if(o!==d)o.open=false})}));

/* form -> WhatsApp */
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target,v=n=>f.elements[n].value.trim();let ok=true;
  ['name','email','phone','company','msg'].forEach(n=>{
    const bad=!v(n)||(n==='email'&&!/^\S+@\S+\.\S+$/.test(v(n)));
    f.elements[n].classList.toggle('err',bad);if(bad)ok=false});
  const note=$('#formNote');
  if(!ok){note.textContent='Please complete the highlighted fields.';return}
  const text=`Hello AI Automation Labs,\nName: ${v('name')}\nCompany: ${v('company')}\nEmail: ${v('email')}\nPhone: ${v('phone')}\nInterest: ${f.elements.area.value}\n\n${v('msg')}`;
  window.open('https://wa.me/919591377442?text='+encodeURIComponent(text),'_blank','noopener');
  note.textContent='Thanks. WhatsApp should have opened with your message.';f.reset();
});
})();

/* animated bot: travels with the cursor, looks at it, blinks */
(()=>{
const bot=document.getElementById('bot');if(!bot)return;
const svg=bot.querySelector('svg'),head=document.getElementById('botHead'),eyes=document.getElementById('botEyes'),
      eL=document.getElementById('eyeL'),eR=document.getElementById('eyeR'),hL=document.getElementById('hlL'),hR=document.getElementById('hlR'),say=document.getElementById('botSay');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const m={x:0,y:0},p={x:0,y:0},c={hx:0,hy:0,r:0,ex:0,ey:0};let blink=1,following=false,tilt=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
addEventListener('pointermove',e=>{
  if(e.pointerType&&e.pointerType!=='mouse')return;
  m.x=e.clientX;m.y=e.clientY;
  if(!following){
    const r=bot.getBoundingClientRect();p.x=r.left;p.y=r.top;
    bot.classList.add('follow');following=true;say.classList.remove('show');
  }
},{passive:true});
function loop(){
  const w=bot.offsetWidth,h=bot.offsetHeight;
  if(following){
    const tx=clamp(m.x+26,6,innerWidth-w-6),ty=clamp(m.y+22,6,innerHeight-h-6);
    const dx=(tx-p.x)*.11;p.x+=dx;p.y+=(ty-p.y)*.11;
    tilt+=(clamp(dx*1.4,-16,16)-tilt)*.15;
    bot.style.transform=`translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0)`;
    svg.style.transform=`rotate(${tilt.toFixed(2)}deg)`;
  }
  const r=bot.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.35;
  const mx=following?m.x:cx,my=following?m.y:cy;
  const nx=clamp((mx-cx)/110,-1,1),ny=clamp((my-cy)/110,-1,1);
  const t={hx:nx*6,hy:ny*4,r:nx*9,ex:nx*10,ey:ny*7};
  for(const k in c)c[k]+=(t[k]-c[k])*.14;
  head.setAttribute('transform',`translate(${c.hx.toFixed(2)} ${c.hy.toFixed(2)}) rotate(${c.r.toFixed(2)} 100 108)`);
  eyes.setAttribute('transform',`translate(${c.ex.toFixed(2)} ${c.ey.toFixed(2)})`);
  const ry=(11*blink).toFixed(2);eL.setAttribute('ry',ry);eR.setAttribute('ry',ry);const hr=(3.2*Math.max(blink,.15)).toFixed(2);hL.setAttribute('r',hr);hR.setAttribute('r',hr);
  requestAnimationFrame(loop);
}
function doBlink(){
  const t0=performance.now(),d=170;
  (function f(t){const q=Math.min(1,(t-t0)/d);blink=1-Math.sin(q*Math.PI)*.93;
    if(q<1)requestAnimationFrame(f);else blink=1})(t0);
  setTimeout(doBlink,Math.random()<.25?260:2200+Math.random()*3200);
}
loop();
if(!reduce)setTimeout(doBlink,1800);
setTimeout(()=>{if(!following){say.classList.add('show');setTimeout(()=>say.classList.remove('show'),6000)}},2500);
})();
