/* ГЛАДНИ O’ЧИ — интерактивност на сайта */
const menuData = {

  "Салати": [
    {
      name: "О’ЧИ ГАРДЪН",
      desc: "Розови домати и краставици, краве сирене, гриловани маслини, червен и пресен лук, босилеково песто и зехтин екстра върджин. • 300 г",
      price: 7.99
    },
    {
      name: "ЦЕЗАР С ХРУПКАВО ПИЛЕ",
      desc: "Свеж букет от листни салати с Цезар дресинг, хрупкаво пиле и фино настъргано Parmigiano Reggiano. • 320 г",
      price: 7.89
    },
    {
      name: "ГРЪЦКА САЛАТА С ТИРО",
      desc: "Хрупкаво пиле, розови домати и свежи краставици, тирокафтери, маслини и пресен пипер, с ароматен риган, магданоз и зехтин екстра върджин. • 380 г",
      price: 6.99
    },
    {
      name: "БАЛКАНСКИ ВКУС",
      desc: "Печен червен пипер и сочни розови домати, допълнени с краве сирене и ароматно магданозено песто за свеж и наситен вкус. • 330 г",
      price: 7.29
    },
    {
      name: "САЛАТА МАРЕ",
      desc: "Микс зелени салати, бяла риба, розови домати, печен пипер, краве сирене, крутони и настъргано яйце, с медено-горчичен дресинг. • 360 г",
      price: 7.89
    }
  ],


  "Стартери": [
    {
      name: "КРЕХКИ ПИЛЕШКИ ПУКАНКИ",
      desc: "Крехки пилешки хапки в златиста панко панировка, с пармезан и домашен млечен сос. • 250 г",
      price: 7.49
    },
    {
      name: "КАРТОФКИ АЛПИНА",
      desc: "Домашни пържени картофки, овкусени с пармезан, чесън и ароматни билки. • 250 г",
      price: 4.49
    },
    {
      name: "СКАРИДИ КРИСПИ",
      desc: "Кралски скариди в златиста панко панировка, поднесени с нежен сос „Хиляда острова“. • 200 г",
      price: 10.99
    },
    {
      name: "ТЕЛЕШКИ ЕЗИК",
      desc: "Бавно сварен телешки език, сотиран в ароматно чесново масло, с фин пармезан и пресен магданоз. • 200 г",
      price: 9.49
    },
    {
      name: "CHEESE & BERRIES",
      desc: "Златисти хапки от топено сирене с нежна текстура, поднесени с ароматно боровинково сладко за перфектен баланс между сладко и солено. • 250 г",
      price: 5.49
    },
    {
      name: "СЪРЦА АЛ ДЖОЙО",
      desc: "Сотирани пилешки сърчица в ароматно чесново масло, завършени с лимон за свеж финал. • 200 г",
      price: 7.99
    },
    {
      name: "ПРЕМИУМ СЕЛЕКЦИЯ",
      desc: "Трио от тарама хайвер, печени чушки с краве сирене и краве сирене с печени орехи и мед, поднесени с топло гръцко хлебче. • 350 г",
      price: 7.99
    },
    {
      name: "ДОМАШНИ БРУСКЕТИ",
      desc: "Хрупкави брускети с „Филаделфия“, в два варианта – с чери домати, домашно песто и бейби моцарела или с фино прошуто крудо. • 200 г",
      price: 6.49
    }
  ],


  "Основни": [
    {
      name: "МЕДАЛЬОНИ АРТЕ",
      desc: "Медальони от свинско бон филе, запечени до златисто, с ароматен сос „Братен джус“ и сотирани картофки с билки. • 380 г",
      price: 10.99
    },
    {
      name: "ПИЛЕШКИ ШНИЦЕЛ МОНТЕ",
      desc: "Златист пилешки шницел върху кадифено картофено пюре, залят с ароматен сметанов гъбен сос. • 400 г",
      price: 9.49
    },
    {
      name: "PORK & CHEDDAR",
      desc: "Бавно печено дърпано свинско с разтопен чедър, кремообразно картофено пюре, домашен колсло и пресен лук. • 400 г",
      price: 9.99
    },
    {
      name: "ПИТА БАЛКАНИКА",
      desc: "Селска питка, пълнена с дърпано свинско, запечени картофи, сотирани гъби, лук и разтопена моцарела, завършена с яйце на очи. • 420 г",
      price: 9.29
    },
    {
      name: "КИНОА ТРЮФЕЛ",
      desc: "Златисти кюфтенца от киноа върху нежно картофено пюре, завършени с ароматна трюфел майонеза. • 320 г",
      price: 8.49
    },
    {
      name: "БЯЛА РИБА КРИСПИ",
      desc: "Филе от бяла риба в златиста хрупкава панировка, с домашен колсло, пържени картофки, лимоново маслен сос и свеж лимон. • 380 г",
      price: 9.49
    }
  ],


  "Паста": [
    {
      name: "СПАГЕТИ КАРБОНАРА",
      desc: "Прясна паста, панчета, жълтък, пармиджано. • 300 г",
      price: 7.49
    },
    {
      name: "СПАГЕТИ БОЛОНЕЗЕ",
      desc: "Прясна паста, лук, моркови, мляно месо, доматен сос и пармиджано. • 350 г",
      price: 7.49
    }
  ],


  "Бургери": [
    {
      name: "ПИЛЕШКИ ЧИЙЗБУРГЕР",
      desc: "Питка бриош, бургер сос, чедър, домат, зелена салата и пържени картофки. • 400 г",
      price: 7.99
    },
    {
      name: "ТЕЛЕШКИ ЧИЙЗБУРГЕР",
      desc: "Питка бриош, BBQ сос, яйце, чътни от краставичка, карамелизиран лук, чедър и домашни пържени картофки. • 380 г",
      price: 8.99
    },
    {
      name: "БУРГЕР С ДЪРПАНО СВИНСКО",
      desc: "Питка бриош, BBQ сос, чедър, карамелизиран лук, зелена салата и домашни пържени картофки. • 400 г",
      price: 8.49
    }
  ],


  "ВВQ/ГРИЛ": [
    {
      name: "ГРИЛ СЕЛЕКЦИЯ",
      desc: "Пилешко филе, свинска вратна пържола, свинско бон филе, 3 кюфтета и 3 кебапчета, печени печурки и пържени картофки, поднесени с домашна лютеница. • 1.500 кг",
      price: 24.99
    },
    {
      name: "БАЛКАНСКО ТРИО",
      desc: "Избор от 3 кюфтета или 3 кебапчета, поднесени с микс зелени салати, домашна лютеница и пържени картофки. • 550 г",
      price: 6.99
    },
    {
      name: "ТЕЛЕШКИ ГРИЛ",
      desc: "Три телешки кюфтенца, залети със сос „Братен джус“, поднесени с хрупкави картофки с ароматни подправки и домашна лютеница. • 550 г",
      price: 9.49
    },
    {
      name: "ПИЛЕШКО ФИЛЕ",
      desc: "• 250 г",
      price: 4.99
    },
    {
      name: "ЛАВРАК НА ГРИЛ",
      desc: "• 350 г",
      price: 7.99
    },
    {
      name: "ЦИПУРА НА ГРИЛ",
      desc: "• 400 г",
      price: 7.49
    },
    {
      name: "СВИНСКА ВРАТНА ПЪРЖОЛА",
      desc: "• 250 г",
      price: 5.99
    }
  ],


  "Домашни хлебчета": [
    {
      name: "СЕЛСКА ПИТКА",
      desc: "• 180 г",
      price: 1.70
    },
    {
      name: "ЧАБАТА С ПОДПРАВКИ",
      desc: "• 150 г",
      price: 1.70
    },
    {
      name: "ЧАБАТА С ЧЕСЪН",
      desc: "• 150 г",
      price: 1.70
    }
  ],


  "Десерти": [
    {
      name: "ТОРТА БИСКОТИНО",
      desc: "• 200 г",
      price: 4.29
    },
    {
      name: "ШОКОЛАДОВО СУФЛЕ",
      desc: "Поднесено с топка ванилов сладолед. • 180 г",
      price: 3.99
    },
    {
      name: "ТОРТА „ЛОТУС“ В ЧАША",
      desc: "• 180 г",
      price: 4.49
    },
    {
      name: "ДРУГ ДЕСЕРТ – ПОПИТАЙ СЕРВИТЬОРА",
      desc: "",
      price: null
    }
  ]

};

const dishImages = {
  "МЕДАЛЬОНИ АРТЕ": "dish-medallions-arte.webp",
  "БАЛКАНСКИ ВКУС": "dish-balkan-vkus.webp",
  "КРЕХКИ ПИЛЕШКИ ПУКАНКИ": "dish-pileshki-pukanki.webp"
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function formatPrice(value) {
  return value == null ? "Цена: по запитване" : `${Number(value).toFixed(2)} €`;
}

function initNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
    document.body.classList.toggle('nav-open', !expanded);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    }
  });
}

function setYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}

function normalizeText(value) {
  return String(value ?? '').toLocaleLowerCase('bg').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function renderMenuCategory(category, content, query = '') {
  const items = menuData[category] || [];
  const q = normalizeText(query);
  const filtered = items.filter(item => !q || normalizeText(`${item.name} ${item.desc || ''}`).includes(q));
  if (!filtered.length) {
    content.innerHTML = `<div class="menu-empty"><strong>Няма намерени ястия.</strong><span>Опитай с друга дума или избери друга категория.</span></div>`;
    return;
  }
  content.innerHTML = `<div class="menu-result-heading"><span>${escapeHtml(category)}</span><small>${filtered.length} ${filtered.length === 1 ? 'предложение' : 'предложения'}</small></div><div class="dish-list">${filtered.map((item) => {
    const image = dishImages[item.name];
    return `<article class="dish-row ${image ? 'dish-row-photo' : ''}">${image ? `<div class="dish-thumb"><img src="${image}" alt="${escapeHtml(item.name)}" loading="lazy"></div>` : `<div class="dish-mark" aria-hidden="true">O’</div>`}<div class="dish-copy"><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.desc || '')}</p></div><strong class="dish-price">${formatPrice(item.price)}</strong></article>`;
  }).join('')}</div>`;
}

function initMenu() {
  const tabs = document.getElementById('tabs');
  const mobile = document.getElementById('mobileCategory');
  const content = document.getElementById('menuContent');
  const search = document.getElementById('menuSearch');
  if (!tabs || !mobile || !content) return;
  const categories = Object.keys(menuData);
  let activeCategory = categories[0];
  tabs.innerHTML = categories.map((name, index) => `<button type="button" class="menu-tab ${index === 0 ? 'active' : ''}" data-category="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join('');
  mobile.innerHTML = categories.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('');
  const show = (name) => {
    activeCategory = name;
    mobile.value = name;
    tabs.querySelectorAll('button').forEach(button => button.classList.toggle('active', button.dataset.category === name));
    renderMenuCategory(name, content, search?.value || '');
  };
  tabs.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-category]');
    if (button) show(button.dataset.category);
  });
  mobile.addEventListener('change', () => show(mobile.value));
  if (search) search.addEventListener('input', () => {
    const query = search.value;
    if (query.trim()) {
      const all = Object.entries(menuData).flatMap(([category, items]) => items.filter(item => normalizeText(`${item.name} ${item.desc || ''}`).includes(normalizeText(query))).map(item => ({...item, category})));
      if (!all.length) { content.innerHTML = `<div class="menu-empty"><strong>Няма резултати за „${escapeHtml(query)}“.</strong><span>Провери изписването или потърси друга дума.</span></div>`; return; }
      content.innerHTML = `<div class="menu-result-heading"><span>Резултати от търсенето</span><small>${all.length} ${all.length === 1 ? 'предложение' : 'предложения'}</small></div><div class="dish-list">${all.map(item => { const image=dishImages[item.name]; return `<article class="dish-row ${image?'dish-row-photo':''}">${image?`<div class="dish-thumb"><img src="${image}" alt="${escapeHtml(item.name)}" loading="lazy"></div>`:`<div class="dish-mark">O’</div>`}<div class="dish-copy"><span class="dish-category">${escapeHtml(item.category)}</span><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.desc || '')}</p></div><strong class="dish-price">${formatPrice(item.price)}</strong></article>`; }).join('')}</div>`;
    } else { show(activeCategory); }
  });
  show(activeCategory);
}

function sendReservationToViber(event) {
  if (event) event.preventDefault();
  const get = (id) => (document.getElementById(id)?.value || '').trim();
  const name = get('rName'), phone = get('rPhone'), date = get('rDate'), time = get('rTime'), people = get('rPeople');
  const occasion = get('rOccasion'), note = get('rNote');
  if (!name || !phone || !date || !time || !people) {
    alert('Моля, попълни: Име, Телефон, Дата, Час и Брой хора.');
    return;
  }
  const count = Number(people);
  if (!Number.isInteger(count) || count < 1 || count > 100) { alert('Моля, въведи валиден брой гости.'); return; }
  const message = `РЕЗЕРВАЦИЯ – Ресторант Гладни O’чи\nИме: ${name}\nТелефон: ${phone}\nДата: ${date}\nЧас: ${time}\nБрой хора: ${people}` + (occasion ? `\nПовод: ${occasion}` : '') + (note ? `\nБележка: ${note}` : '') + `\n\nАдрес: гр. Дупница, ул. Никола Малашевски 9`;
  const viberUrl = `viber://chat?number=${encodeURIComponent('+359895213002')}&text=${encodeURIComponent(message)}`;
  window.location.href = viberUrl;
  window.setTimeout(async () => {
    if (!document.hidden) {
      try { await navigator.clipboard.writeText(message); alert('Viber не се отвори автоматично. Текстът е копиран – отвори Viber и го постави в чата към ресторанта.'); }
      catch { alert('Viber не се отвори автоматично. Копирай текста ръчно:\n\n' + message); }
    }
  }, 900);
}

function initReservationForm() {
  const form = document.getElementById('reservationForm');
  if (form) form.addEventListener('submit', sendReservationToViber);
}

function initGalleryLightbox() {
  const images = Array.from(document.querySelectorAll('.gallery-item img'));
  if (!images.length) return;
  let lightbox = document.querySelector('.lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div'); lightbox.className = 'lightbox'; lightbox.setAttribute('role','dialog'); lightbox.setAttribute('aria-modal','true'); lightbox.setAttribute('aria-label','Преглед на снимка');
    lightbox.innerHTML = '<button type="button" class="lightbox-close" aria-label="Затвори">×</button><button type="button" class="lightbox-prev" aria-label="Предишна снимка">‹</button><img alt=""><button type="button" class="lightbox-next" aria-label="Следваща снимка">›</button>';
    document.body.appendChild(lightbox);
  }
  const preview = lightbox.querySelector('img'); let index = 0;
  const show = (next) => { index = (next + images.length) % images.length; preview.src = images[index].src; preview.alt = images[index].alt; };
  const close = () => { lightbox.classList.remove('is-open'); document.body.classList.remove('lightbox-open'); };
  images.forEach((img, i) => img.addEventListener('click', () => { show(i); lightbox.classList.add('is-open'); document.body.classList.add('lightbox-open'); }));
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(index - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(index + 1));
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', (event) => { if (!lightbox.classList.contains('is-open')) return; if (event.key === 'Escape') close(); if (event.key === 'ArrowLeft') show(index - 1); if (event.key === 'ArrowRight') show(index + 1); });
}

function initBackToTop() {
  const button = document.createElement('button'); button.className = 'back-to-top'; button.type = 'button'; button.setAttribute('aria-label','Към началото'); button.textContent = '↑'; document.body.appendChild(button);
  const update = () => button.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', update, {passive:true}); update();
  button.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation(); setYear(); initMenu(); initReservationForm(); initGalleryLightbox(); initBackToTop();
});
