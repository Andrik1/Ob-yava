/* ═══════════════════════════════════════════════════════
   OBSIDIAN — Advanced UI/UX JavaScript
   Loader · Cursor · Magnetic · Parallax · Modals · Data
═══════════════════════════════════════════════════════ */

'use strict';

// ── DATA ─────────────────────────────────────────────────

const CATS = [
  { id:'electronics', label:'Електроніка', emoji:'💻', count:3412 },
  { id:'auto',        label:'Авто',        emoji:'🚗', count:2187 },
  { id:'realty',      label:'Нерухомість', emoji:'🏠', count:1854 },
  { id:'fashion',     label:'Мода',        emoji:'👗', count:2903 },
  { id:'home',        label:'Дім і сад',   emoji:'🛋️', count:987  },
  { id:'sport',       label:'Спорт',       emoji:'🏋️', count:741  },
  { id:'animals',     label:'Тварини',     emoji:'🐾', count:512  },
  { id:'kids',        label:'Дитяче',      emoji:'🧸', count:639  },
];

const ADS = [
  { id:1,  title:'MacBook Pro 16" M3 Pro — як новий',     cat:'electronics', catLabel:'Електроніка', price:245000, neg:false, city:'Київ',    date:'2 год. тому',  emoji:'💻', prem:true,  isNew:false, isHot:true,  views:847,  seller:{name:'Олексій М.',    rating:'★★★★★',reviews:124, emoji:'👤'}, desc:'MacBook Pro 16", чіп M3 Pro, 18GB RAM, 512GB SSD. Стан ідеальний — використовувався 4 місяці. Є всі документи та коробка. Причина продажу — перехід на стаціонарний ПК.' },
  { id:2,  title:'iPhone 15 Pro Max 256GB Natural Titanium',cat:'electronics',catLabel:'Електроніка', price:52000, neg:true,  city:'Харків',  date:'5 год. тому',  emoji:'📱', prem:false, isNew:true,  isHot:false, views:412,  seller:{name:'Марія К.',      rating:'★★★★☆',reviews:56,  emoji:'👤'}, desc:'iPhone 15 Pro Max у кольорі Natural Titanium, 256GB. Стан 9/10, незначні подряпини на рамці. Комплект повний, є гарантія.' },
  { id:3,  title:'BMW 5 Series 2021 — 520d xDrive',        cat:'auto',        catLabel:'Авто',        price:1850000,neg:false, city:'Дніпро',  date:'1 день тому',  emoji:'🚗', prem:true,  isNew:false, isHot:false, views:1203, seller:{name:'AutoPro',       rating:'★★★★★',reviews:398, emoji:'🏢'}, desc:'2021 рік, 2.0 дизель xDrive, 190 к.с. Пробіг 38 000 км. Повна комплектація: панорамний дах, шкіряний салон, HUD, Harman Kardon. Без ДТП, сервісна книга.' },
  { id:4,  title:'3-кімнатна квартира в ЖК "Сонячний"',    cat:'realty',      catLabel:'Нерухомість', price:3200000,neg:true,  city:'Одеса',   date:'3 дні тому',   emoji:'🏠', prem:true,  isNew:false, isHot:false, views:2104, seller:{name:'АН Преміум',    rating:'★★★★★',reviews:87,  emoji:'🏢'}, desc:'Простора 3-кімнатна квартира, 94 м², 12/18 поверх, ЖК бізнес-класу. Авторський ремонт, вбудована кухня, гардеробна. Охорона, підземний паркінг.' },
  { id:5,  title:'Sony PlayStation 5 + 3 ігри',            cat:'electronics', catLabel:'Електроніка', price:18500, neg:false, city:'Львів',   date:'6 год. тому',  emoji:'🎮', prem:false, isNew:false, isHot:true,  views:689,  seller:{name:'Іван Т.',       rating:'★★★☆☆',reviews:12,  emoji:'👤'}, desc:'PS5 Disc Edition + Spider-Man 2, God of War Ragnarök, Hogwarts Legacy. Стан відмінний. Продаю через переїзд.' },
  { id:6,  title:'Trek Marlin 7 2023 — гірський велосипед', cat:'sport',       catLabel:'Спорт',       price:22000, neg:true,  city:'Запоріжжя',date:'2 дні тому',  emoji:'🚵', prem:false, isNew:false, isHot:false, views:293,  seller:{name:'CycleShop UA',  rating:'★★★★☆',reviews:34,  emoji:'🏪'}, desc:'Trek Marlin 7, розмір M, гідравлічні гальма Shimano, вилка RockShox Judy. Пробіг мінімальний. Є всі документи.' },
  { id:7,  title:'Кутовий диван у стилі лофт — шкіра',     cat:'home',        catLabel:'Дім і сад',   price:34000, neg:true,  city:'Київ',    date:'4 дні тому',   emoji:'🛋️', prem:false, isNew:false, isHot:false, views:441,  seller:{name:'МебліДом',      rating:'★★★★★',reviews:201, emoji:'🏪'}, desc:'Кутовий диван, натуральна шкіра, 320×200 см. Трансформується у ліжко. Ящик для білизни. 8 місяців використання.' },
  { id:8,  title:'Цуценята лабрадора — метрика та щеплення',cat:'animals',     catLabel:'Тварини',     price:8000,  neg:false, city:'Харків',  date:'1 день тому',  emoji:'🐾', prem:false, isNew:true,  isHot:false, views:1876, seller:{name:'GoldenPaw',      rating:'★★★★★',reviews:67,  emoji:'🏠'}, desc:'Цуценята лабрадора 2 місяці. Є метрика, перше щеплення. Батьки — чемпіони. Забарвлення: шоколад, чорний.' },
  { id:9,  title:'Сукня вечірня Valentino — оригінал',      cat:'fashion',     catLabel:'Мода',        price:28000, neg:true,  city:'Київ',    date:'3 год. тому',  emoji:'👗', prem:false, isNew:false, isHot:false, views:534,  seller:{name:'Анна В.',       rating:'★★★★☆',reviews:29,  emoji:'👤'}, desc:'Оригінальна сукня Valentino, розмір S, чорний шовк, довжина макі. Одягала один раз. Є чек та сертифікат автентичності.' },
  { id:10, title:'Samsung Galaxy S24 Ultra 12/512GB',        cat:'electronics', catLabel:'Електроніка', price:48000, neg:false, city:'Одеса',   date:'8 год. тому',  emoji:'📱', prem:false, isNew:true,  isHot:false, views:712,  seller:{name:'MobileCity',     rating:'★★★★★',reviews:412, emoji:'🏪'}, desc:'Samsung S24 Ultra 12/512GB, Titanium Black. Новий, у плівці. Гарантія 12 місяців від магазину. S-Pen у комплекті.' },
  { id:11, title:'Toyota Land Cruiser 300 GR Sport 2022',    cat:'auto',        catLabel:'Авто',        price:6200000,neg:false,city:'Київ',    date:'1 тиж. тому',  emoji:'🚙', prem:true,  isNew:false, isHot:false, views:3241, seller:{name:'AutoLux UA',     rating:'★★★★★',reviews:156, emoji:'🏢'}, desc:'LC 300 GR Sport, 2022, V6 3.5 twin-turbo 415 к.с. Пробіг 19 000 км. Адаптивна підвіска, Matrix LED. Повна документація.' },
  { id:12, title:'Apple Watch Ultra 2 49mm + ремінці',       cat:'electronics', catLabel:'Електроніка', price:28500, neg:false, city:'Дніпро',  date:'5 год. тому',  emoji:'⌚', prem:false, isNew:false, isHot:true,  views:924,  seller:{name:'Дмитро Л.',      rating:'★★★★★',reviews:88,  emoji:'👤'}, desc:'Apple Watch Ultra 2, 49mm, корпус з титану. Стан 10/10. Місяць використання. Коробка, чарджер та два ремінці.' },
];

const TICKER_ITEMS = [
  'MacBook Pro M3 · 245 000 ₴','BMW 5 Series 2021 · 1 850 000 ₴',
  '3-кімн. квартира Одеса · 3 200 000 ₴','iPhone 15 Pro Max · 52 000 ₴',
  'PS5 + 3 ігри · 18 500 ₴','Apple Watch Ultra 2 · 28 500 ₴',
  'Toyota LC 300 · 6 200 000 ₴','Trek Marlin 7 · 22 000 ₴',
];

// ── STATE ─────────────────────────────────────────────────

const ST = {
  wish: new Set(),
  filter: 'all',
  sort: 'newest',
  view: 'grid',
  visible: 8,
  query: '',
  postStep: 1,
};

// ── UTILS ─────────────────────────────────────────────────

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const fmtPrice = n => n.toLocaleString('uk-UA') + ' ₴';
const clamp = (v,mn,mx) => Math.min(mx, Math.max(mn, v));

// ── LOADER ────────────────────────────────────────────────

function runLoader() {
  const loader = $('#loader');
  const fill   = $('#ldFill');
  const pct    = $('#ldPct');
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 18;
    if (p >= 100) { p = 100; clearInterval(iv); finish(); }
    fill.style.width = p + '%';
    pct.textContent = Math.floor(p) + '%';
  }, 120);
  function finish() {
    setTimeout(() => {
      loader.classList.add('done');
      document.body.classList.remove('is-loading');
    }, 300);
  }
}

// ── CURSOR ────────────────────────────────────────────────

let mx = 0, my = 0, rx = 0, ry = 0;

function initCursor() {
  const cur  = $('#cur');
  const ring = $('#curRing');
  const txt  = $('#curText');

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left  = mx + 'px';
    cur.style.top   = my + 'px';
    txt.style.left  = (mx + 28) + 'px';
    txt.style.top   = (my - 10) + 'px';
  });

  // Smooth follower
  ;(function follow() {
    rx += (mx - rx) * .1;
    ry += (my - ry) * .1;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(follow);
  })();

  // Hover classes
  function bindHover(sel, label='') {
    $$(sel).forEach(el => {
      el.addEventListener('mouseenter', () => {
        cur.classList.add('big');
        ring.classList.add('big');
        if (label) { txt.textContent = label; txt.classList.add('show'); }
      });
      el.addEventListener('mouseleave', () => {
        cur.classList.remove('big','act');
        ring.classList.remove('big','act');
        txt.classList.remove('show');
      });
    });
  }

  bindHover('a, button, .chip, .cat-card, .feat-card, .ad-card, .sbp-tag, label');

  // Action hover (gold btn)
  $$('.mag').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cur.classList.add('act'); ring.classList.add('act');
    });
    el.addEventListener('mouseleave', () => {
      cur.classList.remove('act'); ring.classList.remove('act');
    });
  });
}

// ── MAGNETIC BUTTONS ──────────────────────────────────────

function initMagnetic() {
  $$('.mag').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width/2);
      const dy = e.clientY - (r.top  + r.height/2);
      btn.style.transform = `translate(${dx*.35}px, ${dy*.45}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ── HEADER SCROLL ─────────────────────────────────────────

function initHeader() {
  const hd = $('#header');
  window.addEventListener('scroll', () => {
    hd.classList.toggle('stuck', window.scrollY > 30);
  }, { passive: true });
}

// ── SEARCH ────────────────────────────────────────────────

function initSearch() {
  const sb   = $('#searchbar');
  const sinp = $('#searchInput');
  const tog  = $('#searchToggle');

  const open  = () => { sb.classList.add('open'); setTimeout(() => sinp.focus(), 300); };
  const close = () => sb.classList.remove('open');

  tog.addEventListener('click', () => sb.classList.contains('open') ? close() : open());

  // Keyboard shortcut
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault(); open();
    }
    if (e.key === 'Escape') { close(); closeAdModal(); closePostModal(); }
  });

  // Searchbar category pills
  $$('.sc', sb).forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.sc', sb).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ST.filter = btn.dataset.c;
    });
  });

  // Popular tags
  $$('.sbp-tag').forEach(t => {
    t.addEventListener('click', () => {
      sinp.value = t.dataset.q;
      sinp.focus();
    });
  });

  // Submit search
  sinp.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      ST.query = sinp.value.trim();
      ST.visible = 8;
      renderAds();
      close();
      $('#adsSec').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // Hero search pill
  $('#heroSearchPill').addEventListener('click', open);

  // Hero chips
  $$('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      ST.query = chip.dataset.q;
      ST.visible = 8;
      renderAds();
      $('#adsSec').scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast(`Пошук: ${chip.dataset.q}`, '🔍', 'success');
    });
  });

  // Browse all
  $('#heroBrowse').addEventListener('click', () => {
    $('#adsSec').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// ── BURGER ────────────────────────────────────────────────

function initBurger() {
  const b = $('#burger');
  const m = $('#mobMenu');
  b.addEventListener('click', () => {
    b.classList.toggle('open');
    m.classList.toggle('open');
  });
}

// ── PARALLAX FLOATS ───────────────────────────────────────

function initParallax() {
  const cards = [
    { el: $('#hfA'), sx: .025, sy: .02 },
    { el: $('#hfB'), sx:-.018, sy: .03 },
    { el: $('#hfC'), sx: .015, sy:-.02 },
  ];
  const hero = $('.hero');
  if (!hero) return;

  let ticking = false;
  document.addEventListener('mousemove', e => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      cards.forEach(({ el, sx, sy }) => {
        if (el) el.style.transform = `translate(${dx*sx}px, ${dy*sy}px)`;
      });
      ticking = false;
    });
  });
}

// ── COUNTER ANIMATION ─────────────────────────────────────

function animateCounters() {
  $$('.hs-n[data-to]').forEach(el => {
    const target = parseInt(el.dataset.to);
    const dur = 2200;
    const start = performance.now();
    const tick = now => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

const counterObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateCounters(); counterObs.disconnect(); }
}, { threshold: .3 });

// ── REVEAL ON SCROLL ──────────────────────────────────────

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); revealObs.unobserve(e.target); } });
}, { threshold: .08, rootMargin: '0px 0px -30px 0px' });

function observeReveal() {
  $$('.reveal').forEach(el => revealObs.observe(el));
}

// ── CATEGORIES ────────────────────────────────────────────

function renderCats() {
  const grid = $('#catsGrid');
  grid.innerHTML = CATS.map((c, i) => `
    <div class="cat-card reveal" data-cat="${c.id}" style="transition-delay:${i*50}ms" role="button">
      <span class="cat-ico">${c.emoji}</span>
      <span class="cat-name">${c.label}</span>
      <span class="cat-cnt">${c.count.toLocaleString()} оголошень</span>
    </div>
  `).join('');

  $$('.cat-card', grid).forEach(card => {
    card.addEventListener('click', () => {
      ST.filter = card.dataset.cat;
      ST.visible = 8;
      setFtab(card.dataset.cat);
      renderAds();
      $('#adsSec').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  observeReveal();
}

// ── FEATURED TRACK ────────────────────────────────────────

function renderFeatured() {
  const track = $('#featTrack');
  const hot = ADS.filter(a => a.prem || a.isHot);
  track.innerHTML = hot.map(ad => featCardHTML(ad)).join('');

  // Wish buttons
  $$('.feat-wish', track).forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleWish(parseInt(btn.dataset.id), btn);
    });
  });
  // Open modal
  $$('.feat-card', track).forEach(card => {
    card.addEventListener('click', () => openAdModal(parseInt(card.dataset.id)));
  });

  // Scroll buttons
  const scrollBy = 320;
  $('#featPrev').addEventListener('click', () => track.scrollBy({ left: -scrollBy, behavior: 'smooth' }));
  $('#featNext').addEventListener('click', () => track.scrollBy({ left:  scrollBy, behavior: 'smooth' }));
}

function featCardHTML(ad) {
  const isWished = ST.wish.has(ad.id);
  return `
  <div class="feat-card ${ad.prem?'is-premium':''}" data-id="${ad.id}" role="button">
    <div class="feat-img">
      <span>${ad.emoji}</span>
      <div class="feat-img-overlay"></div>
      <div class="feat-badges">
        ${ad.prem ? '<span class="badge-prem">PREMIUM</span>':''}
        ${ad.isNew? '<span class="badge-new">NEW</span>':''}
        ${ad.isHot? '<span class="badge-hot">🔥</span>':''}
      </div>
      <button class="feat-wish ${isWished?'on':''}" data-id="${ad.id}" title="Обране">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="${isWished?'#e05050':'none'}" stroke="${isWished?'#e05050':'currentColor'}" stroke-width="1.5" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
    </div>
    <div class="feat-body">
      <div class="feat-cat">${ad.catLabel}</div>
      <div class="feat-title">${ad.title}</div>
      <div class="feat-price">${fmtPrice(ad.price)}${ad.neg?'<span class="neg"> Торг</span>':''}</div>
      <div class="feat-meta">
        <span class="feat-loc">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${ad.city}
        </span>
        <span>${ad.date}</span>
      </div>
    </div>
  </div>`;
}

// ── ADS GRID ──────────────────────────────────────────────

function getAds() {
  let list = [...ADS];
  if (ST.filter !== 'all') list = list.filter(a => a.cat === ST.filter);
  if (ST.query) {
    const q = ST.query.toLowerCase();
    list = list.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.city.toLowerCase().includes(q) ||
      a.catLabel.toLowerCase().includes(q)
    );
  }
  // Sort
  if (ST.sort === 'price_asc')  list.sort((a,b) => a.price - b.price);
  if (ST.sort === 'price_desc') list.sort((a,b) => b.price - a.price);
  if (ST.sort === 'popular')    list.sort((a,b) => b.views - a.views);
  return list;
}

function renderAds() {
  const grid  = $('#adsGrid');
  const list  = getAds();
  const shown = list.slice(0, ST.visible);
  const total = list.length;

  $('#adsCnt').textContent = total + ' оголошень';

  if (!shown.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:5rem;color:var(--white-5)">
        <div style="font-size:3rem;margin-bottom:1rem">🔍</div>
        <div style="font-family:var(--f-mono);font-size:.8rem;letter-spacing:.1em">НІЧОГО НЕ ЗНАЙДЕНО</div>
      </div>`;
    return;
  }

  grid.innerHTML = shown.map(adCardHTML).join('');

  if (ST.view === 'list') grid.classList.add('is-list');
  else grid.classList.remove('is-list');

  // Staggered reveal
  $$('.ad-card', grid).forEach((el, i) => {
    setTimeout(() => el.classList.add('revealed'), i * 55);
  });

  // Wish buttons
  $$('.ac-wish', grid).forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleWish(parseInt(btn.dataset.id), btn);
    });
  });
  // Open modal
  $$('.ad-card', grid).forEach(card => {
    card.addEventListener('click', () => openAdModal(parseInt(card.dataset.id)));
  });

  // Load more
  const lm = $('#loadMore');
  const remaining = total - ST.visible;
  lm.style.display = remaining > 0 ? 'inline-flex' : 'none';
  $('#lmCnt').textContent = remaining > 0 ? `ще ${Math.min(remaining, 4)}` : '';
}

function adCardHTML(ad) {
  const isWished = ST.wish.has(ad.id);
  return `
  <div class="ad-card ${ad.prem?'prem':''}" data-id="${ad.id}" role="button">
    <div class="ac-img">
      <span class="ac-img-emoji">${ad.emoji}</span>
      <div class="ac-img-overlay"></div>
      <div class="ac-badges">
        ${ad.prem ? '<span class="badge-prem">PREMIUM</span>':''}
        ${ad.isNew? '<span class="badge-new">NEW</span>':''}
        ${ad.isHot? '<span class="badge-hot">🔥</span>':''}
      </div>
      <button class="ac-wish ${isWished?'on':''}" data-id="${ad.id}" title="Обране">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="${isWished?'#e05050':'none'}" stroke="${isWished?'#e05050':'currentColor'}" stroke-width="1.5" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
    </div>
    <div class="ac-body">
      <div class="ac-info">
        <div class="ac-cat">${ad.catLabel}</div>
        <div class="ac-title">${ad.title}</div>
        <div class="ac-price">${fmtPrice(ad.price)}${ad.neg?'<span class="neg"> Торг</span>':''}</div>
      </div>
      <div class="ac-meta">
        <span class="ac-loc">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${ad.city}
        </span>
        <span>${ad.date}</span>
      </div>
    </div>
  </div>`;
}

// ── FILTER TABS ───────────────────────────────────────────

function setFtab(f) {
  $$('.ft').forEach(t => t.classList.toggle('active', t.dataset.f === f));
}

function initFilters() {
  $$('.ft').forEach(t => {
    t.addEventListener('click', () => {
      ST.filter = t.dataset.f;
      ST.visible = 8;
      setFtab(t.dataset.f);
      renderAds();
    });
  });
}

// ── SORT ──────────────────────────────────────────────────

function initSort() {
  const btn  = $('#sortBtn');
  const dd   = $('#sortDd');
  const lbl  = $('#sortLabel');

  btn.addEventListener('click', e => {
    e.stopPropagation();
    dd.classList.toggle('open');
  });
  document.addEventListener('click', () => dd.classList.remove('open'));

  $$('.sdd-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      $$('.sdd-opt').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      ST.sort = opt.dataset.s;
      lbl.textContent = opt.textContent;
      dd.classList.remove('open');
      renderAds();
    });
  });
}

// ── VIEW TOGGLE ───────────────────────────────────────────

function initViewToggle() {
  $$('.vt').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.vt').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ST.view = btn.dataset.v;
      renderAds();
    });
  });
}

// ── LOAD MORE ─────────────────────────────────────────────

function initLoadMore() {
  $('#loadMore').addEventListener('click', () => {
    ST.visible += 4;
    renderAds();
  });
}

// ── WISHLIST ──────────────────────────────────────────────

function toggleWish(id, btn) {
  if (ST.wish.has(id)) {
    ST.wish.delete(id);
    toast('Видалено з обраного', '🤍');
  } else {
    ST.wish.add(id);
    toast('Додано до обраного!', '❤️', 'success');
  }
  updateWishCount();
  // Update button state
  if (btn) {
    btn.classList.toggle('on', ST.wish.has(id));
    const svg = btn.querySelector('svg');
    if (svg) {
      const on = ST.wish.has(id);
      svg.setAttribute('fill', on ? '#e05050' : 'none');
      svg.setAttribute('stroke', on ? '#e05050' : 'currentColor');
    }
  }
}

function updateWishCount() {
  $('#wishCount').textContent = ST.wish.size;
  // Also sync mobile badge if it exists
  const mob = $('#mobWishBadge');
  if (mob) {
    mob.textContent = ST.wish.size;
    mob.classList.toggle('has-items', ST.wish.size > 0);
  }
}

$('#wishBtn').addEventListener('click', () => {
  toast(ST.wish.size ? `В обраному ${ST.wish.size} оголошень` : 'Обране порожнє', ST.wish.size ? '❤️' : '🤍', ST.wish.size ? 'success' : '');
});

// ── AD MODAL ──────────────────────────────────────────────

function openAdModal(id) {
  const ad = ADS.find(a => a.id === id);
  if (!ad) return;
  const body = $('#adBody');

  body.innerHTML = `
  <div class="ad-modal-grid">
    <div class="adm-gallery">
      <div class="adm-main">${ad.emoji}</div>
      <div class="adm-thumbs">
        <div class="adm-thumb on">${ad.emoji}</div>
        <div class="adm-thumb">📷</div>
        <div class="adm-thumb">📷</div>
        <div class="adm-thumb">📷</div>
      </div>
    </div>
    <div class="adm-info">
      <div class="adm-badges">
        ${ad.prem ? '<span class="badge-prem">PREMIUM</span>':''}
        ${ad.isNew? '<span class="badge-new">NEW</span>':''}
        ${ad.isHot? '<span class="badge-hot">🔥 HOT</span>':''}
      </div>
      <h2 class="adm-title">${ad.title}</h2>
      <div class="adm-price">${fmtPrice(ad.price)}${ad.neg?' <small style="font-family:var(--f-mono);font-size:.4em;color:var(--white-5)"> торг</small>':''}</div>
      <div class="adm-meta">
        <div class="adm-mi"><span class="adm-ml">Категорія</span><span class="adm-mv">${ad.catLabel}</span></div>
        <div class="adm-mi"><span class="adm-ml">Місто</span><span class="adm-mv">${ad.city}</span></div>
        <div class="adm-mi"><span class="adm-ml">Опубліковано</span><span class="adm-mv">${ad.date}</span></div>
        <div class="adm-mi"><span class="adm-ml">Перегляди</span><span class="adm-mv">${ad.views.toLocaleString()}</span></div>
      </div>
      <p class="adm-desc">${ad.desc}</p>
      <div class="adm-seller">
        <div class="adm-av">${ad.seller.emoji}</div>
        <div>
          <div class="adm-sn">${ad.seller.name}</div>
          <div class="adm-sr">${ad.seller.rating} · ${ad.seller.reviews} відгуків</div>
        </div>
      </div>
      <div class="adm-actions">
        <button class="btn-contact" onclick="toast('Номер скопійовано!', '📞', 'success')">📞 Показати номер</button>
        <button class="btn-msg" onclick="toast('Повідомлення надіслано!', '✉️', 'success')">✉️ Написати продавцю</button>
        <button class="btn-msg" onclick="toggleWishFromModal(${ad.id})">
          ${ST.wish.has(ad.id)?'❤️ В обраному':'🤍 До обраного'}
        </button>
      </div>
    </div>
  </div>`;

  openOverlay('adOverlay');
}

window.toggleWishFromModal = function(id) {
  toggleWish(id, null);
  openAdModal(id);
};

function closeAdModal() { closeOverlay('adOverlay'); }

$('#adClose').addEventListener('click', closeAdModal);
$('#adOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeAdModal(); });

// ── POST MODAL ────────────────────────────────────────────

function openPostModal() { openOverlay('postOverlay'); goStep(1); }
function closePostModal() { closeOverlay('postOverlay'); }

$('#postBtn').addEventListener('click', openPostModal);
$('#postClose').addEventListener('click', closePostModal);
$('#postOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closePostModal(); });
$('#loginBtn').addEventListener('click', () => toast('Форма входу в розробці', '🔐'));

// Steps
function goStep(n) {
  ST.postStep = n;
  $$('.pm-page').forEach(p => p.classList.remove('active'));
  $$('.pm-step').forEach(s => {
    const sn = parseInt(s.dataset.s);
    s.classList.toggle('active', sn === n);
    s.classList.toggle('done', sn < n);
  });
  $(`#pmP${n}`).classList.add('active');
}

$('#s1next').addEventListener('click', () => goStep(2));
$('#s2back').addEventListener('click', () => goStep(1));
$('#s2next').addEventListener('click', () => goStep(3));
$('#s3back').addEventListener('click', () => goStep(2));
$('#submitPost').addEventListener('click', () => {
  closePostModal();
  toast('Оголошення успішно розміщено!', '✅', 'success');
});

// Upload zone
$('#uploadZone').addEventListener('click', () => toast('Вибір файлів у розробці', '📁'));

// ── OVERLAY HELPERS ───────────────────────────────────────

function openOverlay(id) {
  $(`#${id}`).classList.add('open');
  $(`#${id}`).setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
function closeOverlay(id) {
  $(`#${id}`).classList.remove('open');
  $(`#${id}`).setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

// ── TICKER ────────────────────────────────────────────────

function renderTicker() {
  const track = $('#tickerTrack');
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  track.innerHTML = items.map(t => `<span class="t-item">${t}</span>`).join('');
}

// ── TOAST ─────────────────────────────────────────────────

function toast(msg, ico='◆', type='') {
  const shelf = $('#toastShelf');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span class="toast-ico">${ico}</span><span>${msg}</span>`;
  shelf.appendChild(el);
  requestAnimationFrame(() => el.classList.add('in'));
  setTimeout(() => {
    el.classList.remove('in');
    setTimeout(() => el.remove(), 400);
  }, 2800);
}
window.toast = toast;

// ── MOBILE DETECTION ──────────────────────────────────────

const isMobile = () => window.innerWidth <= 680;
const isTouch  = () => window.matchMedia('(hover:none) and (pointer:coarse)').matches;

// ── MOBILE BOTTOM NAV ──────────────────────────────────────

function initMobNav() {
  // Sync wish badge
  function syncMobWishBadge() {
    const badge = $('#mobWishBadge');
    if (!badge) return;
    badge.textContent = ST.wish.size;
    badge.classList.toggle('has-items', ST.wish.size > 0);
  }
  // Override updateWishCount to also update mobile badge
  const _orig = updateWishCount;
  window.updateWishCount = function() {
    _orig();
    syncMobWishBadge();
  };

  // Nav item clicks
  $$('.mnb-item').forEach(item => {
    item.addEventListener('click', e => {
      $$('.mnb-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Mobile search button
  const mobSearchBtn = $('#mobSearchBtn');
  if (mobSearchBtn) {
    mobSearchBtn.addEventListener('click', e => {
      e.preventDefault();
      const sb = $('#searchbar');
      sb.classList.toggle('open');
      if (sb.classList.contains('open')) {
        setTimeout(() => $('#searchInput')?.focus(), 300);
      }
      $$('.mnb-item').forEach(i => i.classList.remove('active'));
      mobSearchBtn.classList.add('active');
    });
  }

  // Mobile catalog button → open category sheet
  const mobCatBtn = $('#mobCatBtn');
  if (mobCatBtn) {
    mobCatBtn.addEventListener('click', e => {
      e.preventDefault();
      openCatSheet();
    });
  }

  // Mobile post button
  const mobPostBtn = $('#mobPostBtn');
  if (mobPostBtn) {
    mobPostBtn.addEventListener('click', () => openPostModal());
  }

  // Mobile wish nav btn
  const mobWishNavBtn = $('#mobWishNavBtn');
  if (mobWishNavBtn) {
    mobWishNavBtn.addEventListener('click', e => {
      e.preventDefault();
      toast(ST.wish.size ? `В обраному ${ST.wish.size} оголошень` : 'Обране порожнє',
            ST.wish.size ? '❤️' : '🤍',
            ST.wish.size ? 'success' : '');
    });
  }

  syncMobWishBadge();
}

// ── CATEGORY BOTTOM SHEET ──────────────────────────────────

function openCatSheet() {
  const overlay = $('#catSheetOverlay');
  const grid    = $('#bsCatsGrid');
  if (!overlay || !grid) return;

  // Render categories
  grid.innerHTML = CATS.map(c => `
    <div class="bs-cat ${ST.filter === c.id ? 'active-cat' : ''}" data-cat="${c.id}">
      <span class="bs-ico">${c.emoji}</span>
      <span class="bs-lbl">${c.label}</span>
    </div>
  `).join('');

  // All categories
  const allBtn = document.createElement('div');
  allBtn.className = 'bs-cat' + (ST.filter === 'all' ? ' active-cat' : '');
  allBtn.dataset.cat = 'all';
  allBtn.innerHTML = '<span class="bs-ico">✦</span><span class="bs-lbl">Всі</span>';
  grid.prepend(allBtn);

  $$('.bs-cat', grid).forEach(card => {
    card.addEventListener('click', () => {
      ST.filter = card.dataset.cat;
      ST.visible = 8;
      setFtab(card.dataset.cat);
      renderAds();
      closeCatSheet();
      setTimeout(() => {
        $('#adsSec')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    });
  });

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCatSheet() {
  const overlay = $('#catSheetOverlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function initCatSheet() {
  const overlay = $('#catSheetOverlay');
  const closeBtn = $('#catSheetClose');
  if (!overlay) return;

  closeBtn?.addEventListener('click', closeCatSheet);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeCatSheet();
  });

  // Swipe down to close
  let startY = 0;
  const sheet = $('#catSheet');
  sheet?.addEventListener('touchstart', e => {
    startY = e.touches[0].clientY;
  }, { passive: true });
  sheet?.addEventListener('touchend', e => {
    const dy = e.changedTouches[0].clientY - startY;
    if (dy > 60) closeCatSheet();
  }, { passive: true });
}

// ── SWIPE TO CLOSE MODALS ──────────────────────────────────

function initSwipeToClose(modalId, closeFn) {
  const modal = $(`#${modalId}`);
  if (!modal) return;
  let startY = 0, startScrollTop = 0;

  modal.addEventListener('touchstart', e => {
    startY = e.touches[0].clientY;
    startScrollTop = modal.scrollTop;
  }, { passive: true });

  modal.addEventListener('touchend', e => {
    const dy = e.changedTouches[0].clientY - startY;
    // Only close if swiping down from the top of the modal
    if (dy > 80 && startScrollTop <= 5) closeFn();
  }, { passive: true });
}

// ── PULL TO REFRESH (visual only) ────────────────────────

function initPullIndicator() {
  if (!isTouch()) return;
  let startY = 0;
  let pulling = false;

  document.addEventListener('touchstart', e => {
    startY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchmove', e => {
    if (window.scrollY > 0) return;
    const dy = e.touches[0].clientY - startY;
    if (dy > 0 && dy < 80) {
      pulling = true;
    }
  }, { passive: true });

  document.addEventListener('touchend', () => {
    pulling = false;
  }, { passive: true });
}

// ── SCROLL TO HIDE/SHOW BOTTOM NAV ───────────────────────

function initBottomNavScroll() {
  const nav = $('#mobNavBar');
  if (!nav) return;
  let lastSY = 0;

  window.addEventListener('scroll', () => {
    if (!isMobile()) return;
    const sy = window.scrollY;
    const dy = sy - lastSY;

    if (dy > 8 && sy > 120) {
      nav.style.transform = 'translateY(100%)';
    } else if (dy < -8 || sy < 60) {
      nav.style.transform = 'translateY(0)';
    }
    lastSY = sy;
  }, { passive: true });

  nav.style.transition = 'transform .35s cubic-bezier(.4,0,.2,1)';
}

// ── PREVENT DOUBLE-TAP ZOOM on buttons ───────────────────

function preventDoubleTapZoom() {
  let lastTap = 0;
  document.addEventListener('touchend', e => {
    const now = Date.now();
    if (e.target.closest('button, a, .ad-card, .feat-card, .cat-card, .chip')) {
      if (now - lastTap < 300) e.preventDefault();
      lastTap = now;
    }
  });
}

// ── HAPTIC FEEDBACK (where available) ────────────────────

function haptic(type = 'light') {
  if ('vibrate' in navigator) {
    if (type === 'light')  navigator.vibrate(8);
    if (type === 'medium') navigator.vibrate(15);
    if (type === 'heavy')  navigator.vibrate([10, 5, 10]);
  }
}

// ── INIT ──────────────────────────────────────────────────

function init() {
  runLoader();

  // Only init cursor/parallax/magnetic on non-touch devices
  if (!isTouch()) {
    initCursor();
    initMagnetic();
    initParallax();
  }

  initHeader();
  initSearch();
  initBurger();
  renderCats();
  renderFeatured();
  initFilters();
  initSort();
  initViewToggle();
  initLoadMore();
  renderAds();
  renderTicker();
  initMobNav();
  initCatSheet();
  initBottomNavScroll();
  preventDoubleTapZoom();

  // Swipe-to-close for modals on mobile
  initSwipeToClose('adModal', closeAdModal);
  initSwipeToClose('postModal', closePostModal);

  // Add haptics to key interactions
  if (isTouch()) {
    document.addEventListener('click', e => {
      if (e.target.closest('.gold-btn, .mnb-post, .ac-wish, .feat-wish')) {
        haptic('light');
      }
    });
  }

  // Counter observer
  const statsEl = $('.hero-stats');
  if (statsEl) counterObs.observe(statsEl);

  setTimeout(observeReveal, 100);
}

document.addEventListener('DOMContentLoaded', init);
