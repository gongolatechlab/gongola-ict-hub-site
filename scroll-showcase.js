/* Progressive enhancement: no wheel interception and no scroll lock. */
(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(reduced.matches || !('IntersectionObserver' in window)) return;
  const states=[];
  let pending=false;
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const topOffset=()=>{const nav=document.querySelector('.hub-nav');return nav?Math.ceil(nav.getBoundingClientRect().height):0};
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
  function update(){
    pending=false;
    for(const s of states){
      const y=s.outer.getBoundingClientRect().top;
      const p=clamp((s.top-y)/s.step,0,s.count-1);
      s.children.forEach((child,i)=>{
        const delta=i-p;
        child.style.transform='translate3d('+(clamp(delta,-1,1)*100)+'%,0,0)';
        child.style.visibility='visible';
      });
      s.number.textContent=String(Math.round(p)+1).padStart(2,'0')+' / '+String(s.count).padStart(2,'0');
      s.fill.style.transform='scaleX('+p/(s.count-1)+')';
    }
  }
  function size(s){
    s.top=topOffset();
    s.outer.style.setProperty('--g-scroll-top',s.top+'px');
    const viewport=Math.min(window.innerHeight,document.documentElement.clientHeight||window.innerHeight,window.visualViewport?.height||window.innerHeight);
    const h=Math.max(1,Math.floor(viewport-s.top));
    s.outer.style.setProperty('--g-scroll-height',h+'px');
    s.outer.style.setProperty('--g-chart-height',Math.max(60,h-(s.product?175:95))+'px');
    s.step=Math.max(220,Math.round(h*.65));
    // Sticky end is exactly the outer height minus the stage height.
    // Reserve a final half-step to show the last complete card before release.
    s.outer.style.height=(h+s.step*(s.count-1)+Math.round(s.step*.5))+'px';
    schedule();
  }
  function mount(track,concepts){
    const children=[...track.children];if(children.length<2)return;
    const outer=document.createElement('div'),pin=document.createElement('div'),progress=document.createElement('div');
    outer.className='g-scroll-ready'+(concepts?' g-concepts':'');
    pin.className='g-scroll-pin';
    progress.className='g-scroll-progress';progress.setAttribute('aria-hidden','true');
    progress.innerHTML='<span>'+(concepts?'Market structure':'Chart showcase')+'</span><span class="g-scroll-progress-line"><i class="g-scroll-progress-fill"></i></span><span class="g-scroll-number"></span>';
    track.before(outer);outer.append(pin);pin.append(track,progress);track.classList.add('g-scroll-track');
    const s={outer,pin,track,children,product:track.classList.contains('markets'),count:children.length,number:progress.querySelector('.g-scroll-number'),fill:progress.querySelector('.g-scroll-progress-fill'),top:0,step:1};
    states.push(s);size(s);
    if('ResizeObserver' in window){const ro=new ResizeObserver(()=>size(s));ro.observe(track);s.observer=ro}
    let x=0,y=0,touch=false;
    pin.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;touch=true;x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
    pin.addEventListener('touchend',e=>{if(!touch||!e.changedTouches.length)return;touch=false;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.35)return;if(Math.abs(pin.getBoundingClientRect().top-s.top)>3)return;const p=clamp(Math.round((s.top-outer.getBoundingClientRect().top)/s.step)+(dx<0?1:-1),0,s.count-1);window.scrollTo({top:window.scrollY+outer.getBoundingClientRect().top-s.top+p*s.step,behavior:'smooth'})},{passive:true});
    pin.addEventListener('touchcancel',()=>{touch=false},{passive:true});
    track.addEventListener('focusin',e=>{const index=children.findIndex(c=>c.contains(e.target));if(index<0)return;const current=clamp(Math.round((s.top-outer.getBoundingClientRect().top)/s.step),0,s.count-1);if(index!==current){window.scrollTo({top:window.scrollY+outer.getBoundingClientRect().top-s.top+index*s.step,behavior:'auto'});schedule()}});
  }
  // Make the hub gallery its own full-width chapter, not a moving side column.
  const hubGallery=document.querySelector('.showcase-gallery--ict');
  if(hubGallery){
    const chapter=hubGallery.parentElement,grid=chapter.parentElement;
    if(grid?.classList.contains('grid')){
      grid.classList.add('g-scroll-intro');
      chapter.classList.add('g-scroll-chapter');
      grid.after(chapter);
    }
  }
  document.querySelectorAll('.showcase-gallery--ict,#examples .markets').forEach(t=>mount(t,false));
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',()=>states.forEach(size),{passive:true});
  window.visualViewport?.addEventListener('resize',()=>states.forEach(size),{passive:true});
  reduced.addEventListener?.('change',()=>{if(reduced.matches){for(const s of states){s.observer?.disconnect();s.outer.before(s.track);s.track.classList.remove('g-scroll-track');s.track.style.transform='';s.children.forEach(c=>{c.style.transform='';c.style.visibility=''});s.outer.remove()}states.length=0}});
  schedule();
})();
/* Reuse the public glossary image catalog, with a compact text/link fallback. */
(() => {
  const base='https://gongolaictbot.vercel.app/api/charts';
  for(const card of document.querySelectorAll('.g-concept-card[data-concept]')){
    const category='ict-'+card.dataset.concept;
    const visual=card.querySelector('[data-concept-image]');
    if(!visual)continue;
    const url=new URL(base);
    url.search=new URLSearchParams({mode:'images',category,catalog:'1'});
    fetch(url,{credentials:'omit',cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Catalog unavailable');return r.json()}).then(data=>{
      if(data.status!=='ok'||!Array.isArray(data.items))return;
      const item=data.items.find(x=>typeof x.id==='string'&&/^[a-f0-9-]{36}$/i.test(x.id));
      if(!item)return;
      const img=document.createElement('img');
      img.alt=card.querySelector('h3').textContent+' | Gongola ICT Machine chart example';
      img.decoding='async';
      const src=new URL(base);
      src.search=new URLSearchParams({mode:'images',category,id:item.id});
      img.addEventListener('load',()=>{visual.append(img);card.classList.add('g-has-image')},{once:true});
      img.src=src.href;
    }).catch(()=>{/* Keep the original glossary link usable. */});
  }
})();