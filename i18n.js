/* RU / EN switch: swaps text nodes by dictionary, remembers choice */
(() => {
  const EN = {
    "Кейсы": "Cases",
    "Услуги": "Services",
    "Обо мне": "About",
    "Контакты": "Contacts",
    "AI-кампании, AI-модели, предметка, дизайн веб-креативов и брендинг. Без стоков и нейропластика: свет, композиция и идея в каждом кадре.": "AI campaigns, AI models, product visuals, web creative design and branding. No stock, no AI plastic: light, composition and an idea in every frame.",
    "портфолио": "selected works",
    "Кампании": "Campaigns",
    "предметка, бренды": "product, brands",
    "кисть": "brush",
    "съёмка": "shoots",
    "дизайн и AI-визуал": "design & AI visuals",
    "AI-кампания · 2026": "AI campaign · 2026",
    "AI-кампания белья · 2026": "AI lingerie campaign · 2026",
    "смотреть кейс": "view case",
    "AI-кампейны, fashion-контент и айдентика. Каждый проект: от идеи и мудборда до финальной генерации и монтажа.": "AI campaigns, fashion content and identity. Every project goes from idea and moodboard to the final generation and edit.",
    "Традиционная японская эстетика и fashion в реалистичной подаче: кадры, которые невозможно снять в реальной жизни. Генерации, видео-рил и монтаж с музыкой.": "Traditional Japanese aesthetics meet fashion in a realistic look: frames that are impossible to shoot in real life. Generations, a video reel and an edit to music.",
    "смотреть проект ↗︎": "view project ↗︎",
    "AI-кампания украшений.": "AI jewelry campaign.",
    "Настоящее здесь только серебро Alan Crocetti: девушки, звери, макияж и свет созданы в AI. Сырая fashion-эстетика и одна жёсткая вспышка.": "Only the Alan Crocetti silver is real: the girls, the animals, the make-up and the light were created with AI. Raw fashion and one hard flash.",
    "Ретро-бельё в эстетике советского шика. Ангельские крылья, плёночный свет и котик в главной роли. Весь кампейн собран в нейросетях, имея всего по одному референсу на каждое из двух изделий.": "Retro lingerie in Soviet-chic aesthetics. Angel wings, film light and a kitten in the lead role. The whole campaign was built with AI from just one reference for each of the two pieces.",
    "AI-контент для пижам.": "AI content for pyjamas.",
    "Сатин, бигуди, утро в гардеробной. Лайфстайл- и инстаграмная съёмка бренда без студии и моделей.": "Satin, rollers, a morning in the dressing room. A lifestyle and Instagram shoot for the brand, with no studio and no models.",
    "Купальники для маркетплейсов без съёмки. Лето без перелёта, яхта без аренды, модель без кастинга. Карточки с настроением летней кампании, а не каталога.": "Swimwear for marketplaces, no shoot needed. Summer without a flight, a yacht without a rental, a model without a casting. Product cards with the mood of a summer campaign, not a catalogue.",
    "Продакшн креативных съёмок.": "Creative shoot production.",
    "Концепция, свет, локации и пост. Кадры, которые раскрывают модель, и сюжеты, придуманные специально под неё.": "Concept, light, locations and post. Frames that reveal the model, and stories made especially for her.",
    "Айдентика галереи современного искусства.": "Identity for a contemporary art gallery.",
    "Логотип, персонажи и навигация для пространства, где искусство говорит о чувствах.": "Logo, characters and wayfinding for a space where art speaks about feelings.",
    "Этикетка изотоника и линейки добавок. Хром, гжель и движение.": "Label for an isotonic drink and a supplement line. Chrome, gzhel and motion.",
    "Не для общего доступа, но для тебя — по запросу.": "Not for public view, but for you — on request.",
    "18+ и закрытые проекты — по запросу · 18+ & private work on request": "18+ & private work on request",
    "Воссоздание концепта и визуала через продакшн и арт": "Recreating concepts and visuals through production and art",
    "кампейны, созданные с нуля в AI.": "campaigns created from scratch with AI.",
    "Арт-дирекшн AI-кампаний": "Art direction of AI campaigns",
    "AI-модели и персонажи": "AI models & characters",
    "AI-предметка": "AI product visuals",
    "Брендинг и айдентика": "Branding & identity",
    "Вёрстка и препресс": "Layout & prepress",
    "Продакшн живых съёмок": "Live photo shoot production",
    "Живопись и иллюстрация": "Painting & illustration",
    "сделаем стиль": "let's make it stylish",
    "*ПИШИ": "*WRITE",
    "меню": "menu",
    "закрыть": "close"
  };
  const norm = s => s.replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
  const nodes = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentNode.closest('script,style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  while (walk.nextNode()) {
    const n = walk.currentNode, k = norm(n.nodeValue);
    if (k && EN[k]) nodes.push({ n, ru: n.nodeValue, en: n.nodeValue.replace(/\S[\s\S]*\S|\S/, EN[k]) });
  }
  const sw = document.querySelector('.lang');
  const [bRu, bEn] = sw ? sw.querySelectorAll('b,i') : [];
  let cur = 'ru';
  const mb = document.querySelector('.nav__btn');
  const fixBtn = () => { if (!mb) return; const k = norm(mb.textContent); const ru = {menu:'меню', close:'закрыть'}; if (cur === 'en' && EN[k]) mb.textContent = EN[k]; else if (cur === 'ru' && ru[k]) mb.textContent = ru[k]; };
  if (mb) new MutationObserver(fixBtn).observe(mb, { childList: true, characterData: true, subtree: true });
  const set = lang => {
    cur = lang;
    nodes.forEach(o => { o.n.nodeValue = lang === 'en' ? o.en : o.ru; });
    document.documentElement.lang = lang;
    fixBtn();
    if (bRu && bEn) { bRu.style.opacity = lang === 'ru' ? 1 : .45; bEn.style.opacity = lang === 'en' ? 1 : .45; }
    try { localStorage.setItem('lang', lang); } catch (e) {}
  };
  if (bRu && bEn) {
    [bRu, bEn].forEach(el => { el.style.cursor = 'pointer'; el.setAttribute('role', 'button'); el.tabIndex = 0; });
    bRu.addEventListener('click', () => set('ru'));
    bEn.addEventListener('click', () => set('en'));
    [bRu, bEn].forEach((el, i) => el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(i ? 'en' : 'ru'); } }));
  }
  let saved = 'ru'; try { saved = localStorage.getItem('lang') || 'ru'; } catch (e) {}
  if (saved === 'en') set('en');
})();
