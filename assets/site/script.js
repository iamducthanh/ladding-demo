const S = 'assets/spa/';
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const vnd = n => n.toLocaleString('vi-VN') + 'đ';
const DISCOUNT = 0.10; // đặt online giảm 10%
const DURS = [60,75,90,120];
const STD = [1250000,1550000,1850000,2000000];
const VN  = [1380000,1685000,1990000,2150000];

const treatments = {
  bamboo:  {name:'Massage tre', pic:'service-spa-6-ab855167.webp', method:'Gậy tre đặc trưng Việt Nam, massage tay, dầu hữu cơ', prices:STD, combo:'Combo 150 phút: 2.190.000đ (massage tre 90′ + tẩy tế bào chết 45′ + xông thảo dược 15′)'},
  herbal:  {name:'Massage thảo dược', pic:'service-spa-2-278d4ebe.webp', method:'Dầu La Belle Vie, túi thảo dược Thái chườm ấm', prices:STD, off:'GIẢM 30%', combo:'Combo 150 phút: 2.190.000đ (thảo dược 90′ + tẩy tế bào chết 45′ + xông thảo dược 15′)'},
  thai:    {name:'Massage Thái truyền thống', pic:'service-spa-4-f870a21a.webp', method:'Không dùng dầu', prices:STD},
  asian:   {name:'Asian Blend', pic:'service-spa-3-8b096750.webp', method:'Massage tay kết hợp dầu hữu cơ', prices:STD},
  hotstone:{name:'Đá nóng trị liệu', pic:'service-spa-1-0a08d4c6.webp', method:'Đá nóng, massage tay, dầu hữu cơ', prices:STD},
  vietnam: {name:'Massage truyền thống Việt Nam', pic:'service-spa-7-bfa6c44e.webp', method:'Tinh dầu, thảo dược Việt Nam, massage tay', prices:VN, off:'GIẢM 10%', combo:'Combo bốn tay 150 phút: 4.590.000đ (massage bốn tay 90′ + tẩy tế bào chết 45′ + bồn thảo dược Dao đỏ 15′)'}
};
const services = [
  ['Massage toàn thân','Việt Nam, thảo dược, tre, đá nóng, Thái, Asian Blend và bốn tay.','service-spa-4-f870a21a.webp'],
  ['Lưng - Vai - Gáy - Đầu','Giải tỏa vùng cổ vai gáy bằng đá ấm, tre và thảo dược.','service-spa-3-8b096750.webp'],
  ['Trị liệu bàn chân','Bấm huyệt bàn chân, ngâm chân thảo dược, đá ấm và dầu hữu cơ.','ngam-chan-6-b12b8df1.webp'],
  ['Massage Việt Nam','Kỹ thuật truyền thống kết hợp đá mã não ấm và thảo dược.','Agate-ston-2-6f9fa020.webp'],
  ['Signature toàn thân','Đá ấm, tre, thảo dược và dầu hữu cơ cho trải nghiệm trọn vẹn.','service-spa-8-046e287d.webp'],
  ['Chăm sóc da mặt','Classic và Luxury Facial với Gua Sha và đá ấm.','services-spa-6-deebb65c.webp'],
  ['Chăm sóc da body','Tẩy tế bào chết, ủ body với dừa, trà xanh, sữa yến mạch, muối Biển Chết.','herbal-10-9504e0d6.webp'],
  ['Gói đặc biệt &amp; thư giãn','Kết hợp massage, facial, tẩy tế bào chết, ủ body và xông thảo dược.','spa-near-hoan-kiem-lake-5-35b652d8.webp'],
  ['Gội đầu - Bồn thảo dược - Xông hơi','Bồn gỗ lá Dao đỏ, jacuzzi, xông hơi, gội đầu thư giãn.','jacuzzi-6-be906c2e.webp']
];

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);} }), {threshold:.12});
const observe = () => $$('.reveal:not(.in)').forEach(el => io.observe(el));

/* ---------- Services cards ---------- */
$('#svcList').innerHTML = services.map((s,i)=>`
  <a class="svc-card reveal" style="--d:${(i%3)*.12}s" href="#banggia">
    <img src="${S+s[2]}" alt="${s[0]}" loading="lazy">
    <span class="go">→</span>
    <div class="in"><span class="no">0${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>
  </a>`).join('');

/* ---------- Marquee ---------- */
const mk = ['Đá mã não Việt Nam','Massage bốn tay','Bồn gỗ lá Dao đỏ','Trà &amp; khăn lạnh chào đón','Mở cửa đến 2:30 sáng','Đặt online giảm 10%'];
const mkHtml = mk.map(t=>`<span>✦ ${t}</span>`).join('');
$('#marq').innerHTML = mkHtml + mkHtml + mkHtml + mkHtml;

/* ---------- Select options + estimator ---------- */
const keys = Object.keys(treatments);
const optSvc = keys.map(k=>`<option value="${k}">${treatments[k].name}</option>`).join('');
const optDur = DURS.map((d,i)=>`<option value="${i}">${d} phút</option>`).join('');
['#qSvc','#fSvc'].forEach(id=>$(id).innerHTML = optSvc);
['#qDur','#fDur'].forEach(id=>$(id).innerHTML = optDur);
$('#qDur').value = $('#fDur').value = 2;

function price(k,i){ return treatments[k].prices[i]; }
function updateEst(src){
  const [sv,du] = src==='f' ? ['#fSvc','#fDur'] : ['#qSvc','#qDur'];
  const other = src==='f' ? ['#qSvc','#qDur'] : ['#fSvc','#fDur'];
  $(other[0]).value = $(sv).value; $(other[1]).value = $(du).value;
  const p = price($(sv).value, +$(du).value), n = Math.round(p*(1-DISCOUNT)/1000)*1000;
  ['#qOld','#fOld'].forEach(i=>$(i).textContent = vnd(p));
  ['#qNew','#fNew'].forEach(i=>$(i).textContent = vnd(n));
}
['#qSvc','#qDur'].forEach(id=>$(id).addEventListener('change',()=>updateEst('q')));
['#fSvc','#fDur'].forEach(id=>$(id).addEventListener('change',()=>updateEst('f')));
updateEst('q');

/* date inputs: today onwards */
const today = new Date(); today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
const iso = today.toISOString().slice(0,10);
['#qDate','#fDate'].forEach(id=>{ $(id).min = iso; $(id).value = iso; });
$('#qDate').addEventListener('change',()=>$('#fDate').value=$('#qDate').value);
$('#fDate').addEventListener('change',()=>$('#qDate').value=$('#fDate').value);

/* ---------- Price menu tabs ---------- */
const tabs = $('#tabs'), box = $('#menuBox');
tabs.innerHTML = keys.map(k=>`<button class="tab" data-k="${k}">${treatments[k].name}</button>`).join('');
function showTab(k){
  const t = treatments[k];
  $$('.tab').forEach(b=>b.classList.toggle('on', b.dataset.k===k));
  box.innerHTML = `
    <div class="pic"><img src="${S+t.pic}" alt="${t.name}"></div>
    <div class="info">
      <h3>${t.name}${t.off?`<span class="off">${t.off}</span>`:''}</h3>
      <div class="method">Phương pháp: ${t.method}</div>
      <ul class="prices">${DURS.map((d,i)=>`<li data-k="${k}" data-i="${i}"><span>${d} phút</span><i></i><b>${vnd(t.prices[i])}</b></li>`).join('')}</ul>
      ${t.combo?`<div class="combo">🎁 ${t.combo}</div>`:''}
      <a class="btn" href="#lienhe" data-svc="${k}">Đặt liệu trình này</a>
    </div>`;
  box.querySelectorAll('li').forEach(li=>li.addEventListener('click',()=>pick(li.dataset.k,li.dataset.i)));
  box.querySelectorAll('[data-svc]').forEach(a=>a.addEventListener('click',()=>pick(a.dataset.svc)));
}
function pick(k,i){
  $('#fSvc').value = k; if(i!==undefined) $('#fDur').value = i;
  updateEst('f');
  if(i!==undefined) $('#lienhe').scrollIntoView();
}
tabs.addEventListener('click',e=>{ if(e.target.dataset.k) showTab(e.target.dataset.k); });
showTab('bamboo');
$$('.promo [data-svc]').forEach(a=>a.addEventListener('click',()=>pick(a.dataset.svc)));

/* ---------- Hero slider ---------- */
const slides = $$('#slides .slide'), dots = $('#dots');
let cur = 0, timer;
slides.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(i+1));b.onclick=()=>{go(i);restart();};dots.appendChild(b);});
dots.children[0].classList.add('active');
function go(i){
  slides[cur].classList.remove('active'); dots.children[cur].classList.remove('active');
  cur = (i+slides.length)%slides.length;
  slides[cur].classList.add('active'); dots.children[cur].classList.add('active');
}
function restart(){clearInterval(timer);timer=setInterval(()=>go(cur+1),6500);}
restart();

/* ---------- Falling petals ---------- */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const p = $('#petals');
  for(let i=0;i<16;i++){
    const s = document.createElement('span'); s.className='petal';
    s.style.left = Math.random()*100+'%';
    s.style.setProperty('--dx',(Math.random()*160-80)+'px');
    s.style.animationDuration = (9+Math.random()*10)+'s';
    s.style.animationDelay = (-Math.random()*18)+'s';
    s.style.transform = `scale(${.6+Math.random()*.9})`;
    p.appendChild(s);
  }
}

/* ---------- Countdown to end of month ---------- */
function tick(){
  const n = new Date(), end = new Date(n.getFullYear(), n.getMonth()+1, 1) - n;
  const d = Math.floor(end/864e5), h = Math.floor(end%864e5/36e5), m = Math.floor(end%36e5/6e4), s = Math.floor(end%6e4/1e3);
  [['#cd',d],['#ch',h],['#cm',m],['#cs',s]].forEach(([id,v])=>$(id).textContent = String(v).padStart(2,'0'));
}
tick(); setInterval(tick,1000);

/* ---------- Header / progress / active link ---------- */
const header = $('#header'), toTop = $('#toTop'), bar = $('#progress');
const links = [...$$('#menu a:not(.btn)')];
const secs = links.map(a=>$(a.getAttribute('href')));
function onScroll(){
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle('scrolled', y>60);
  toTop.classList.toggle('show', y>700);
  bar.style.width = (y/h*100)+'%';
  let idx = -1; secs.forEach((s,i)=>{ if(s && s.getBoundingClientRect().top <= 140) idx = i; });
  links.forEach((a,i)=>a.classList.toggle('active', i===idx));
}
addEventListener('scroll', onScroll, {passive:true}); onScroll();
toTop.onclick = ()=>scrollTo({top:0,behavior:'smooth'});
$('#menuBtn').onclick = ()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.addEventListener('click',()=>$('#menu').classList.remove('open')));

/* ---------- Lightbox ---------- */
const lb = $('#lightbox'), lbImg = lb.querySelector('img');
$$('.gallery .g').forEach(g=>g.addEventListener('click',()=>{const im=g.querySelector('img');lbImg.src=im.src;lbImg.alt=im.alt;lb.classList.add('open');}));
lb.onclick = ()=>lb.classList.remove('open');
addEventListener('keydown',e=>{ if(e.key==='Escape') lb.classList.remove('open'); });

/* ---------- Booking form -> WhatsApp ---------- */
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),4200);}
$('#bookForm').addEventListener('submit',e=>{
  e.preventDefault();
  const phone = $('#phone').value.replace(/\s/g,'');
  if(!/^(0|\+?84|\+)\d{8,13}$/.test(phone)){ toast('Số điện thoại không hợp lệ.'); return; }
  const k = $('#fSvc').value, i = +$('#fDur').value;
  const msg = [
    'Xin chào Land Zen Spa, tôi muốn đặt lịch:',
    `Họ tên: ${$('#name').value.trim()}`,
    `SĐT: ${phone}`,
    `Liệu trình: ${treatments[k].name} - ${DURS[i]} phút`,
    `Ngày giờ: ${$('#fDate').value} ${$('#fTime').value}`,
    `Số khách: ${$('#fGuests').value}`,
    `Tạm tính (đã giảm 10%): ${$('#fNew').textContent}`,
    $('#note').value.trim() ? `Ghi chú: ${$('#note').value.trim()}` : ''
  ].filter(Boolean).join('\n');
  window.open('https://wa.me/84327918768?text='+encodeURIComponent(msg),'_blank','noopener');
  toast('Đã mở WhatsApp. Chỉ cần nhấn gửi để hoàn tất đặt lịch.');
});

observe();
