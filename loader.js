/* MHVwork — logo → laadbalk → ingelogd (op basis van 1-laden.html en 2-ingelogd.html) */
(function(){
  const Y='#F5C800', HOUD=150, MORPH=800;
  const art=`<svg viewBox="0 0 512 512" role="img" aria-label="MHVwork laden">
  <g class="logo"><rect width="512" height="512" rx="100" fill="#1A3BB5"/>
  <path d="M340 215C395 215 410 238 410 275S395 335 340 335" fill="none" stroke="${Y}" stroke-width="24" stroke-linecap="round"/>
  <circle cx="340" cy="195" r="72" fill="#1A3BB5" stroke="${Y}" stroke-width="20"/>
  <path d="M340 133v15M340 242v15M278 195h15M387 195h15" stroke="${Y}" stroke-width="10" stroke-linecap="round"/>
  <path d="M340 164v31h26" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>
  <rect class="bar" stroke="${Y}" fill="${Y}"/><rect class="fill" x="76" y="248" height="16" rx="8" fill="${Y}" width="0"/>
  <path class="line" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
  <circle class="ring" cx="256" cy="256" r="134" fill="none" stroke="#22C55E" stroke-width="13" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" transform="rotate(-90 256 256)" opacity="0"/></svg>`;
  const mix=(a,b,t)=>a+(b-a)*t, ease=t=>t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2,
        part=(t,s,e)=>ease(Math.min(1,Math.max(0,(t-s)/(e-s)))), set=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])};
  let run=null;
  function stop(){ if(run){ cancelAnimationFrame(run.raf); run=null; } }
  function start(host, cap){
    stop(); host.innerHTML=art;
    let saved=null;
    try{ saved=JSON.parse(sessionStorage.getItem('mhv_ld')); sessionStorage.removeItem('mhv_ld'); }catch(e){}
    if(saved && Date.now()-saved.at>8000) saved=null;
    const q=c=>host.querySelector('.'+c);
    const r=run={t:saved?saved.t:0, p:saved?saved.p:0, cap:cap||.9, last:null, end:null, cb:null};
    function frame(now){
      const dt=r.last===null?0:Math.min(50,now-r.last); r.last=now; r.t+=dt;
      const m=part(r.t,HOUD,HOUD+MORPH);
      q('logo').setAttribute('opacity',1-part(r.t,HOUD,HOUD+400));
      set(q('bar'),{x:mix(110,76,m),y:mix(160,248,m),width:mix(230,360,m),height:mix(230,16,m),rx:mix(32,8,m),
        'stroke-width':mix(24,0,m),'fill-opacity':mix(0,.22,m),'stroke-opacity':m<1?1:0});
      if(m===1){
        // tijdens het laden kruipt de balk naar het plafond; pas als alles klaar is naar 100%
        r.p = r.cb ? Math.min(1,r.p+dt/350) : r.p+(r.cap-r.p)*dt/1400;
        set(q('fill'),{width:360*r.p, opacity:r.p>.02?1:0});
        if(r.cb && r.p===1 && r.end===null) r.end=r.t+120;
      }
      if(r.end!==null && r.t>=r.end){
        const u=r.t-r.end, a=part(u,0,550), b=part(u,350,950);
        const tekst=host.parentNode.querySelector('.ld-caption'); if(tekst && u>500) tekst.textContent='Ingelogd';
        q('bar').setAttribute('opacity',0); q('fill').setAttribute('opacity',0);
        set(q('line'),{opacity:1, d:`M${mix(84,202,a)} 256L${mix(256,240,a)} ${mix(256,294,a)}L${mix(428,310,a)} ${mix(256,224,a)}`,
          stroke:`rgb(${mix(245,34,a)},${mix(200,197,a)},${mix(0,94,a)})`, 'stroke-width':mix(16,13,a)});
        set(q('ring'),{'stroke-dashoffset':1-b, opacity:b>0?1:0});
        if(u>1250){ const cb=r.cb; stop(); cb(); return; }
      }
      r.raf=requestAnimationFrame(frame);
    }
    r.raf=requestAnimationFrame(frame);
  }
  addEventListener('pagehide',()=>{ if(run) try{ sessionStorage.setItem('mhv_ld',JSON.stringify({t:run.t,p:run.p,at:Date.now()})); }catch(e){} });
  window.MHVLoad={start, stop, done(cb){ if(run) run.cb=cb; else cb(); }};
})();
