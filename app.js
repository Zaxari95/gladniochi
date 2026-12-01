/* ГЛАДНИ O’ЧИ — мобилна навигация, меню, резервации и галерия */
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
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('mainNav');
  if (!header || !toggle || !nav) return;

  let scrim = document.querySelector('.nav-scrim');
  if (!scrim) {
    scrim = document.createElement('button');
    scrim.type = 'button';
    scrim.className = 'nav-scrim';
    scrim.setAttribute('aria-label', 'Затвори навигацията');
    scrim.hidden = true;
    document.body.appendChild(scrim);
  }

  const isMobileNav = () => window.matchMedia('(max-width: 1120px)').matches;
  const closeNav = (restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Отвори навигацията');
    nav.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    scrim.hidden = true;
    if (restoreFocus) toggle.focus();
  };
  const openNav = () => {
    if (!isMobileNav()) return;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Затвори навигацията');
    nav.classList.add('is-open');
    document.body.classList.add('nav-open');
    scrim.hidden = false;
  };

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    if (expanded) closeNav(); else openNav();
  });
  scrim.addEventListener('click', () => closeNav(true));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeNav()));
  document.addEventListener('pointerdown', (event) => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !header.contains(event.target) && event.target !== scrim) closeNav();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeNav(true);
  });
  window.addEventListener('resize', () => {
    if (!isMobileNav()) closeNav();
  }, { passive: true });
}

function setYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}

function normalizeText(value) {
  return String(value ?? '')
    .toLocaleLowerCase('bg')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function renderDishRow(item, categoryLabel = '') {
  const image = dishImages[item.name];
  const imageMarkup = image
    ? `<div class="dish-thumb"><img src="${image}" alt="${escapeHtml(item.name)}" width="1448" height="1086" loading="lazy" decoding="async"></div>`
    : '<div class="dish-mark" aria-hidden="true">O’</div>';
  const categoryMarkup = categoryLabel ? `<span class="dish-category">${escapeHtml(categoryLabel)}</span>` : '';
  const descriptionMarkup = item.desc ? `<p>${escapeHtml(item.desc)}</p>` : '';
  return `<article class="dish-row ${image ? 'dish-row-photo' : ''}">
    ${imageMarkup}
    <div class="dish-copy">${categoryMarkup}<h3>${escapeHtml(item.name)}</h3>${descriptionMarkup}</div>
    <strong class="dish-price">${formatPrice(item.price)}</strong>
  </article>`;
}

function renderDishList(items, content, heading, categoryLabel = '') {
  if (!items.length) {
    content.innerHTML = `<div class="menu-empty"><strong>Няма намерени ястия.</strong><span>Опитай с друга дума или избери друга категория.</span></div>`;
    return;
  }
  const count = items.length;
  content.innerHTML = `<div class="menu-result-heading"><span>${escapeHtml(heading)}</span><small>${count} ${count === 1 ? 'предложение' : 'предложения'}</small></div><div class="dish-list">${items.map(({ item, category }) => renderDishRow(item, category || categoryLabel)).join('')}</div>`;
}

function initMenu() {
  const tabs = document.getElementById('tabs');
  const mobile = document.getElementById('mobileCategory');
  const content = document.getElementById('menuContent');
  const search = document.getElementById('menuSearch');
  if (!tabs || !mobile || !content) return;

  const categories = Object.keys(menuData);
  let activeCategory = categories[0] || '';
  const categoryVisuals = {
    "Салати": { image: "dish-balkan-vkus.webp", mark: "✦", caption: "СВЕЖО И ЛЕКО" },
    "Стартери": { image: "dish-pileshki-pukanki.webp", mark: "◈", caption: "ЗА СПОДЕЛЯНЕ" },
    "Основни": { image: "dish-medallions-arte.webp", mark: "✧", caption: "ЛЮБИМИ ВКУСОВЕ" },
    "Паста": { mark: "∿", caption: "ИТАЛИАНСКО ВДЪХНОВЕНИЕ" },
    "Бургери": { mark: "▤", caption: "СОЧНИ И ЩЕДРИ" },
    "ВВQ/ГРИЛ": { mark: "♨", caption: "ОТ ГРИЛА" },
    "Домашни хлебчета": { mark: "⌑", caption: "ПРИГОТВЕНИ С ГРИЖА" },
    "Десерти": { mark: "✧", caption: "СЛАДЪК ФИНАЛ" }
  };

  tabs.innerHTML = categories.map((name, index) => {
    const visual = categoryVisuals[name] || { mark: "O’", caption: "ОТ НАШЕТО МЕНЮ" };
    const visualMarkup = visual.image
      ? `<span class="menu-tab-visual"><img src="${visual.image}" alt="" width="1448" height="1086" loading="lazy" decoding="async"></span>`
      : `<span class="menu-tab-visual menu-tab-symbol" aria-hidden="true">${visual.mark}</span>`;
    return `<button type="button" class="menu-tab${index === 0 ? ' active' : ''}" data-category="${escapeHtml(name)}" aria-pressed="${index === 0 ? 'true' : 'false'}">${visualMarkup}<span class="menu-tab-copy"><small>${escapeHtml(visual.caption)}</small><strong>${escapeHtml(name)}</strong></span><span class="menu-tab-arrow" aria-hidden="true">↗</span></button>`;
  }).join('');
  mobile.innerHTML = categories.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('');

  const showCategory = (name) => {
    if (!Object.prototype.hasOwnProperty.call(menuData, name)) return;
    activeCategory = name;
    mobile.value = name;
    tabs.querySelectorAll('button[data-category]').forEach((button) => {
      const active = button.dataset.category === name;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const items = (menuData[name] || []).map(item => ({ item, category: name }));
    renderDishList(items, content, name);
  };

  const showSearchResults = (query) => {
    const normalized = normalizeText(query);
    if (!normalized) {
      showCategory(activeCategory || categories[0]);
      return;
    }
    const results = Object.entries(menuData).flatMap(([category, items]) =>
      items
        .filter(item => normalizeText(`${item.name} ${item.desc || ''}`).includes(normalized))
        .map(item => ({ item, category }))
    );
    renderDishList(results, content, results.length ? 'Резултати от търсенето' : `Няма резултати за „${query}“`);
  };

  tabs.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-category]');
    if (!button) return;
    if (search) search.value = '';
    showCategory(button.dataset.category);
  });
  mobile.addEventListener('change', () => {
    if (search) search.value = '';
    showCategory(mobile.value);
  });
  if (search) {
    let timer = 0;
    search.addEventListener('input', () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => showSearchResults(search.value), 90);
    });
  }

  if (categories.length) showCategory(categories[0]);
}

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  helper.style.pointerEvents = 'none';
  document.body.appendChild(helper);
  helper.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch { copied = false; }
  helper.remove();
  if (!copied) throw new Error('Clipboard unavailable');
  return true;
}

function sendReservationToViber(event) {
  event.preventDefault();
  const get = (id) => (document.getElementById(id)?.value || '').trim();
  const name = get('rName');
  const phone = get('rPhone');
  const date = get('rDate');
  const time = get('rTime');
  const people = get('rPeople');
  const occasion = get('rOccasion');
  const note = get('rNote');

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    alert('Моля, въведи валиден телефонен номер.');
    document.getElementById('rPhone')?.focus();
    return;
  }
  const count = Number(people);
  if (!Number.isInteger(count) || count < 1 || count > 100) {
    alert('Моля, въведи валиден брой гости (от 1 до 100).');
    document.getElementById('rPeople')?.focus();
    return;
  }
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const selectedDate = new Date(year, month - 1, day, hour, minute);
  if (!date || !time || Number.isNaN(selectedDate.getTime()) || selectedDate.getTime() < Date.now()) {
    alert('Моля, избери бъдеща дата и час за резервацията.');
    document.getElementById('rDate')?.focus();
    return;
  }

  const message = `РЕЗЕРВАЦИЯ – Ресторант Гладни O’чи\nИме: ${name}\nТелефон: ${phone}\nДата: ${date}\nЧас: ${time}\nБрой хора: ${people}`
    + (occasion ? `\nПовод: ${occasion}` : '')
    + (note ? `\nБележка: ${note}` : '')
    + `\n\nАдрес: гр. Дупница, ул. Никола Малашевски 9`;
  const viberUrl = `viber://chat?number=${encodeURIComponent('+359895213002')}&text=${encodeURIComponent(message)}`;

  // Custom URL scheme opens Viber; if the app is unavailable, the text is copied as a fallback.
  window.location.href = viberUrl;
  window.setTimeout(async () => {
    if (document.visibilityState === 'visible') {
      try {
        await copyText(message);
        alert('Ако Viber не се е отворил, текстът е копиран. Отвори Viber и го постави в чата към ресторанта.');
      } catch {
        alert('Ако Viber не се е отворил, копирай текста от следващия прозорец и го изпрати към ресторанта:\n\n' + message);
      }
    }
  }, 1400);
}

function initReservationForm() {
  const form = document.getElementById('reservationForm');
  if (!form) return;
  const dateInput = document.getElementById('rDate');
  if (dateInput) dateInput.min = localDateString();
  form.addEventListener('submit', sendReservationToViber);
}

function initGalleryLightbox() {
  const images = Array.from(document.querySelectorAll('.gallery-item img'));
  if (!images.length) return;

  let lightbox = document.querySelector('.lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Преглед на снимка от галерията');
    lightbox.innerHTML = '<button type="button" class="lightbox-close" aria-label="Затвори">×</button><button type="button" class="lightbox-prev" aria-label="Предишна снимка">‹</button><img alt=""><button type="button" class="lightbox-next" aria-label="Следваща снимка">›</button>';
    document.body.appendChild(lightbox);
  }

  const preview = lightbox.querySelector('img');
  const closeButton = lightbox.querySelector('.lightbox-close');
  const previousButton = lightbox.querySelector('.lightbox-prev');
  const nextButton = lightbox.querySelector('.lightbox-next');
  let index = 0;
  let previousFocus = null;

  const show = (nextIndex) => {
    index = (nextIndex + images.length) % images.length;
    preview.src = images[index].currentSrc || images[index].src;
    preview.alt = images[index].alt || 'Снимка от ресторант Гладни O’чи';
    preview.setAttribute('aria-label', `Снимка ${index + 1} от ${images.length}`);
  };
  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  };
  const open = (nextIndex, source) => {
    previousFocus = source;
    show(nextIndex);
    lightbox.classList.add('is-open');
    document.body.classList.add('lightbox-open');
    closeButton.focus();
  };

  images.forEach((img, i) => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Отвори снимка ${i + 1} от галерията`);
    img.addEventListener('click', () => open(i, img));
    img.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open(i, img);
      }
    });
  });
  closeButton.addEventListener('click', close);
  previousButton.addEventListener('click', () => show(index - 1));
  nextButton.addEventListener('click', () => show(index + 1));
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
    if (event.key === 'Tab') {
      const controls = [closeButton, previousButton, nextButton];
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
}

function initBackToTop() {
  if (document.querySelector('.back-to-top')) return;
  const button = document.createElement('button');
  button.className = 'back-to-top';
  button.type = 'button';
  button.setAttribute('aria-label', 'Върни се в началото');
  button.textContent = '↑';
  document.body.appendChild(button);

  let scheduled = false;
  const update = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      button.classList.toggle('visible', window.scrollY > 520);
      scheduled = false;
    });
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}

function initAccordions() {
  ['.events-accordions', '.kuvert-grid'].forEach((groupSelector) => {
    const group = document.querySelector(groupSelector);
    if (!group) return;
    group.querySelectorAll('details').forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!item.open) return;
        group.querySelectorAll('details[open]').forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  setYear();
  initMenu();
  initReservationForm();
  initGalleryLightbox();
  initBackToTop();
  initAccordions();
});
