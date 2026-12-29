const sites=window.SITES||[],cards=document.getElementById('cards'),search=document.getElementById('search'),filters=document.getElementById('filters');let active='All';
const cats=['All',...new Set(sites.map(s=>s.category))];filters.className='filters';filters.innerHTML=cats.map(c=>`<button class="filter ${c==='All'?'active':''}" data-filter="${c}">${c}</button>`).join('');
function revealVisible(){const items=document.querySelectorAll('.reveal:not(.is-visible)');if(!('IntersectionObserver' in window)){items.forEach(el=>el.classList.add('is-visible'));return;}const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});items.forEach(el=>observer.observe(el));}
function render(){const q=(search.value||'').toLowerCase();const found=sites.filter(s=>(active==='All'||s.category===active)&&`${s.name} ${s.category} ${s.description} ${s.services.join(' ')}`.toLowerCase().includes(q));cards.innerHTML=found.length?found.map((s,i)=>`<a class="site-card reveal" href="demos/${s.slug}.html" style="--i:${i};--accent:${s.c1}"><div class="card-image"><img src="${s.image}" alt="${s.imageAlt}" loading="lazy"><span class="tag">${s.category}</span></div><div class="card-content"><div class="card-top"><span class="card-kicker">${s.category} · BUSINESS WEBSITE</span></div><h3>${s.name}</h3><p>${s.description}</p><div class="card-bottom"><span>Explore full website</span><span class="arrow">↗</span></div></div></a>`).join(''):'<div class="empty">No matching websites. Try another keyword or category.</div>';revealVisible();}
filters.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;active=b.dataset.filter;filters.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()});search.addEventListener('input',render);document.getElementById('year').textContent=new Date().getFullYear();
function sendWhatsApp(message){const n=(window.SHOWCASE_CONFIG?.whatsappNumber||'').replace(/\D/g,'');if(!n||n.includes('XXXXXXXXXX')){alert('Please set your WhatsApp number in config.js first.');return}window.open('https://wa.me/'+n+'?text='+encodeURIComponent(message),'_blank','noopener')}
document.getElementById('mainWa').addEventListener('click',e=>{e.preventDefault();sendWhatsApp('Hello! I would like to discuss a website project. Please share your website packages and next steps.')});
const enquiryForm=document.getElementById('projectEnquiry');
if(enquiryForm){enquiryForm.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(enquiryForm);const message=['Hello! I would like to enquire about creating a business website.','Name: '+d.get('name'),'Business: '+d.get('business'),'Business type: '+d.get('type'),'Phone / WhatsApp: '+d.get('phone'),'Website requirements: '+(d.get('requirements')||'Please contact me to discuss.')].join('\n');sendWhatsApp(message);});}
render();

// Homepage hero slideshow: three different high-resolution workplace photographs.
// Homepage hero slideshow: three different high-resolution workplace photographs.
(function(){
 const hero=document.querySelector('.hero-slideshow');
 if(!hero)return;

 const imgs=[
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=90',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=90',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=2000&q=90'
 ];

 const slides=[...hero.querySelectorAll('.hero-slide')];
 if(!slides.length)return;

 let current=0;

 slides.forEach((img,i)=>{
  img.src=imgs[i%imgs.length];
  img.classList.toggle('active',i===0);
 });

 if(slides.length>1){
  window.setInterval(()=>{
   slides[current].classList.remove('active');
   current=(current+1)%slides.length;
   slides[current].classList.add('active');
  },5200);
 }
})();

// Configure the four floating contact shortcuts from config.js.
(function(){
 const c=window.SHOWCASE_CONFIG||{}; const digits=v=>(v||'').replace(/[^0-9+]/g,'');
 const wa=document.getElementById('floatWa'); if(wa){const n=(c.whatsappNumber||'').replace(/\D/g,'');wa.href=n?'https://wa.me/'+n+'?text='+encodeURIComponent('Hello! I would like to know about your website services.'):'#contact';wa.target=n?'_blank':'_self';wa.rel='noopener';}
 const call=document.getElementById('floatCall'); if(call){call.href=c.callNumber?'tel:'+digits(c.callNumber):'#contact';}
 const mail=document.getElementById('floatEmail'); if(mail){mail.href=c.emailAddress?'mailto:'+c.emailAddress:'#contact';}
 const yt=document.getElementById('floatYoutube'); if(yt){yt.href=c.youtubeUrl||'https://www.youtube.com/';}
})();
