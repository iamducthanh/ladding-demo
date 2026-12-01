const IMG = 'assets/images/';
const rooms = [
  {name:'Phòng Studio Full nội thất', addr:'Số 12 ngõ 45 Trần Duy Hưng, Cầu Giấy', area:25, price:4500000, type:'studio', status:'con', img:'noi-that-phong-ngu-lumiere-ocean-crest-768x480-bbba63f1.webp', tags:['Gác lửng','Điều hòa','Nóng lạnh']},
  {name:'Phòng đơn thoáng mát', addr:'Số 8 Nguyễn Chí Thanh, Đống Đa', area:18, price:2800000, type:'don', status:'con', img:'noi-that-phong-ngu-lon-lumiere-ocean-crest-768x480-113b3819.webp', tags:['Cửa sổ lớn','Wifi free','Giờ giấc tự do']},
  {name:'Phòng khép kín có bếp', addr:'Số 30 Lê Văn Lương, Thanh Xuân', area:30, price:5200000, type:'khepkin', status:'con', img:'noi-that-phong-khach-bep-lumiere-ocean-crest-1536x698-008c3e78.webp', tags:['Bếp riêng','WC riêng','Ban công']},
  {name:'Phòng ở ghép (2 người)', addr:'Số 5 Hoàng Quốc Việt, Cầu Giấy', area:28, price:1800000, type:'ghep', status:'con', img:'noi-that-phong-ngu-lumiere-ocean-crest-768x480-bbba63f1.webp', tags:['Giá/người','Giường tầng','Tủ riêng']},
  {name:'Căn mini 1 phòng ngủ', addr:'Số 21 Xuân Thủy, Cầu Giấy', area:35, price:6500000, type:'khepkin', status:'con', img:'phoi-canh-noi-that-lumiere-ocean-crest-768x541-e9163d95.jpeg', tags:['Phòng khách riêng','Thang máy','Bảo vệ 24/7']},
  {name:'Phòng Studio ban công', addr:'Số 67 Kim Mã, Ba Đình', area:27, price:5000000, type:'studio', status:'het', img:'noi-that-phong-ngu-lon-lumiere-ocean-crest-768x480-113b3819.webp', tags:['Ban công','Máy giặt chung','Hầm xe']}
];
const fmt = n => n.toLocaleString('vi-VN') + 'đ';
const priceRanges = {all:[0,1e9], r1:[0,3e6], r2:[3e6,5e6], r3:[5e6,1e9]};
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

/* Scroll reveal */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:.12});
const observe = root => (root||document).querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));

/* Rooms */
function render(list){
  const el = $('#roomList');
  if(!list.length){el.innerHTML='<p style="grid-column:1/-1;text-align:center;color:#64748b">Không tìm thấy phòng phù hợp. Vui lòng thử bộ lọc khác.</p>';return;}
  el.innerHTML = list.map((r,i)=>`
    <article class="card reveal" style="--d:${(i%3)*0.12}s">
      <div class="img"><img src="${IMG+r.img}" alt="${r.name}" loading="lazy">
        <span class="tag ${r.status==='het'?'full':''}">${r.status==='het'?'Đã cho thuê':'Còn trống'}</span>
        <span class="area">📐 ${r.area} m²</span></div>
      <div class="body">
        <h3>${r.name}</h3>
        <div class="addr">📍 ${r.addr}</div>
        <div class="meta">${r.tags.map(t=>`<span>✔ ${t}</span>`).join('')}</div>
        <div class="price"><div><strong>${fmt(r.price)}</strong><small>/tháng</small></div>
        <a class="btn alt" href="#lienhe" data-room="${r.name}" style="padding:9px 20px;font-size:.9rem">Đặt xem phòng</a></div>
      </div>
    </article>`).join('');
  el.querySelectorAll('[data-room]').forEach(a=>a.addEventListener('click',()=>{
    $('#note').value = 'Tôi muốn xem: ' + a.dataset.room;
  }));
  observe(el);
}

function filter(e){
  if(e) e.preventDefault();
  const t = $('#fType').value;
  const [min,max] = priceRanges[$('#fPrice').value];
  const a = $('#fArea').value;
  render(rooms.filter(r =>
    (t==='all'||r.type===t) && r.price>=min && r.price<max &&
    (a==='all' || (a==='a1'&&r.area<20) || (a==='a2'&&r.area>=20&&r.area<30) || (a==='a3'&&r.area>=30))));
  if(e) $('#phong').scrollIntoView();
}
$('#searchForm').addEventListener('submit', filter);
render(rooms);
observe();

/* Hero slider */
const slides = $$('#slides .slide');
const dots = $('#dots');
let cur = 0, timer;
slides.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(i+1));b.onclick=()=>{go(i);restart();};dots.appendChild(b);});
function go(i){
  slides[cur].classList.remove('active'); dots.children[cur].classList.remove('active');
  cur = (i+slides.length)%slides.length;
  slides[cur].classList.add('active'); dots.children[cur].classList.add('active');
}
function restart(){clearInterval(timer);timer=setInterval(()=>go(cur+1),6000);}
dots.children[0].classList.add('active');
restart();

/* Header, progress, back-to-top, active link */
const header = $('#header'), toTop = $('#toTop'), bar = $('#progress');
const links = [...$$('#menu a')];
const sections = links.map(a=>$(a.getAttribute('href')));
function onScroll(){
  const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle('scrolled', y>50);
  toTop.classList.toggle('show', y>600);
  bar.style.width = (y/h*100)+'%';
  let idx = -1;
  sections.forEach((s,i)=>{ if(s && s.getBoundingClientRect().top <= 120) idx = i; });
  links.forEach((a,i)=>a.classList.toggle('active', i===idx));
}
addEventListener('scroll', onScroll, {passive:true}); onScroll();
toTop.onclick = ()=>scrollTo({top:0,behavior:'smooth'});

/* Counters */
const cio = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now();
    (function step(t){
      const p = Math.min((t-t0)/1600,1);
      el.textContent = Math.round(end*(1-Math.pow(1-p,3)));
      if(p<1) requestAnimationFrame(step);
    })(t0);
    cio.unobserve(el);
  });
},{threshold:.6});
$$('[data-count]').forEach(el=>cio.observe(el));

/* Lightbox */
const lb = $('#lightbox'), lbImg = lb.querySelector('img');
$$('.gallery .g').forEach(g=>g.addEventListener('click',()=>{
  const im = g.querySelector('img'); lbImg.src = im.src; lbImg.alt = im.alt; lb.classList.add('open');
}));
lb.addEventListener('click',()=>lb.classList.remove('open'));
addEventListener('keydown',e=>{ if(e.key==='Escape') lb.classList.remove('open'); });

/* Mobile menu */
$('#menuBtn').addEventListener('click',()=>$('#menu').classList.toggle('open'));
links.forEach(a=>a.addEventListener('click',()=>$('#menu').classList.remove('open')));

/* Contact form */
$('#contactForm').addEventListener('submit', e=>{
  e.preventDefault();
  const phone = $('#phone').value.trim();
  if(!/^(0|\+84)\d{9,10}$/.test(phone.replace(/\s/g,''))){alert('Số điện thoại không hợp lệ.');return;}
  $('#msg').style.display='block';
  e.target.reset();
});
