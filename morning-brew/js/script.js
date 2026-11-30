(() => {
  'use strict';

  /* ========================================================================
     1. PROGRESSIVE FEATURE POLYFILLS (Loaded only when native support is missing)
     ======================================================================== */
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
  }

  if (!Object.hasOwn(HTMLElement.prototype, 'focusGroup')) {
    import('https://unpkg.com/@microsoft/focusgroup-polyfill@latest/dist/index.js')
      .then((mod) => mod.polyfill && mod.polyfill())
      .catch(() => {});
  }

  /* ========================================================================
     2. BILINGUAL I18N (Ukrainian / English)
     ======================================================================== */
  const translations = {
    uk: {
      pageTitle: "MORNING BREW — Спешелті кав'ярня | Every morning deserves a better coffee",
      skip: 'Перейти до основного вмісту',
      'nav.aria': 'Головна навігація',
      'nav.toggleAria': 'Відкрити меню навігації',
      'nav.menuBtn': 'Меню',
      'nav.home': 'Головна',
      'nav.about': 'Про нас',
      'nav.menu': 'Меню',
      'nav.story': 'Наша історія',
      'nav.contact': 'Контакти',
      'nav.viewMenu': 'Переглянути меню',
      'hero.title': 'Твій ідеальний ранок починається тут.',
      'hero.subtitle':
        "Відчуй тепло щойно змелених зерен, оксамитову текстуру молока та спокійний ритм міської кав'ярні, створеної для твоїх найкращих ранків.",
      'hero.ctaPrimary': 'Переглянути меню',
      'hero.ctaSecondary': 'Наша історія',
      'hero.meta1': 'Спешелті арабіка',
      'hero.meta2': 'Свіжа випічка щодня',
      'hero.meta3': 'Авторських позицій',
      'discover.kicker': 'Філософія смаку',
      'discover.title': 'Відкрий для себе справжню каву',
      'discover.lead':
        'У MORNING BREW кожна чашка — це результат уважної роботи з фермерськими лотами, точного обсмаження та поваги до часу, який ти приділяєш собі вранці.',
      'discover.adv1Title': 'Ретельно відібрані зерна',
      'discover.adv1Desc':
        'Співпрацюємо з локальними обсмажувальниками та обираємо сезонні лоти арабіки з чистим смаковим профілем.',
      'discover.adv2Title': 'Професійні бариста',
      'discover.adv2Desc':
        'Наші майстри налаштовують помел та екстракцію щоранку, щоб розкрити солодкість та баланс кожного зерна.',
      'discover.adv3Title': 'Свіжоприготовані напої',
      'discover.adv3Desc':
        'Готуємо кожне замовлення індивідуально — від класичного еспресо до ніжних вершкових лате та сніданків.',
      'menu.kicker': 'Насолоджуйся новим смаком',
      'menu.title': 'Наше меню',
      'menu.lead':
        'Обирай класичну каву, авторські поєднання, домашні десерти або поживні сніданки, приготовані зранку.',
      'menu.tabCoffee': 'Кава',
      'menu.tabDesserts': 'Десерти',
      'menu.tabBreakfast': 'Сніданки',
      'badge.classic': 'Класика',
      'badge.hit': 'Хіт',
      'badge.specialty': 'Спешелті',
      'badge.delicate': 'Ніжний',
      'badge.signature': 'Авторське',
      'badge.chocolate': 'Шоколад',
      'badge.dessert': 'Десерт',
      'badge.pastry': 'Випічка',
      'badge.italian': 'Італійська класика',
      'badge.breakfast': 'Сніданок',
      'badge.sweet': 'Солодке',
      'badge.set': 'Сет',
      'badge.healthy': 'Здоровий вибір',
      'prod.espresso': 'Концентрований шот з нотами темного шоколаду, смаженого лісового горіха та карамелі.',
      'prod.americano': "М'який та глибокий чорний напій на основі подвійного еспресо з чистим післясмаком.",
      'prod.cappuccino': 'Ідеальний баланс насиченого еспресо, теплого молока та ніжної шовковистої піни.',
      'prod.flatWhite': 'Подвійний еспресо з тонкою глянцевою молочною текстурою для тих, хто цінує виразний кавовий смак.',
      'prod.latte': "Вершковий та делікатний напій з великою порцією збитого молока та м'якою кавовою основою.",
      'prod.caramelLatte': 'Фірмова солона карамель домашнього приготування, поєднана з теплим молоком та еспресо.',
      'prod.mocha': 'Оксамитове поєднання бельгійського темного шоколаду, еспресо та ніжної молочної піни.',
      'prod.cheesecake': 'Ніжний запечений чізкейк із мадагаскарською ваніллю та хрусткою пісочною основою.',
      'prod.brownie': 'Вологий шоколадний брауні з нотами еспресо та волоським горіхом, ідеальний до фільтру чи лате.',
      'prod.croissant': 'Класичний листковий круасан на фермерському вершковому маслі з хрусткою золотистою скоринкою.',
      'prod.tiramisu': 'Повітряний крем маскарпоне, печиво савоярді, просочене нашим еспресо, та гірке какао.',
      'prod.avocadoToast': 'Підсушений ремісничий хліб на заквасці, крем-авокадо, яйце пашот, мікрогрін та кунжут.',
      'prod.pancakes': 'Теплі пухкі панкейки з ванільним маскарпоне, сезонними ягодами та кленовим сиропом.',
      'prod.croissantBreakfast': 'Теплий вершковий круасан із ніжним скремблом, крем-сиром та міксом свіжого салату.',
      'prod.granolaBowl': 'Домашня запечена гранола з мигдалем, густим грецьким йогуртом, медом та свіжими фруктами.',
      'finder.kicker': 'Персональний підбір',
      'finder.title': 'Знайди свою ідеальну каву',
      'finder.lead': 'Відповідай на декілька запитань, і ми підберемо напій саме для тебе.',
      'finder.q1': '1. Який у тебе зараз настрій?',
      'finder.m1Title': 'Мені потрібна енергія',
      'finder.m1Note': 'Бадьорий старт та яскравий фокус',
      'finder.m2Title': 'Хочу розслабитись',
      'finder.m2Note': 'Затишна пауза без поспіху',
      'finder.m3Title': 'Хочу чогось солодкого',
      'finder.m3Note': 'Десертний настрій у чашці',
      'finder.q2': '2. Який смак тобі ближчий?',
      'finder.f1Title': "М'який та вершковий",
      'finder.f1Note': 'Оксамитова молочна текстура',
      'finder.f2Title': 'Міцний та насичений',
      'finder.f2Note': 'Виразний характер кавового зерна',
      'finder.f3Title': 'Солодкий та делікатний',
      'finder.f3Note': 'Карамельні або шоколадні відтінки',
      'finder.viewInMenu': 'Переглянути в меню',
      'story.kicker': 'Наша історія',
      'story.title': 'Місце, де ранок має смак і тишу',
      'story.p1':
        "MORNING BREW народилася з простої ідеї: створити міську кав'ярню, куди хочеться заходити не лише за кофеїном, а за відчуттям затишку перед початком великого дня.",
      'story.p2':
        'Ми почали з невеликої ростерії та кількох улюблених рецептів, а сьогодні щоранку зустрічаємо гостей ароматом свіжого еспресо, теплої випічки та щирими розмовами за дерев’яною стійкою.',
      'story.quote':
        '«Якість зерна, точність ремесла та спокійна атмосфера — ось три речі, якими ми ніколи не поступаємося.»',
      'reviews.kicker': 'Враження гостей',
      'reviews.title': 'Що кажуть про наш ранок',
      'reviews.note': "Демонстраційні відгуки, створені для презентації концепту кав'ярні.",
      'news.kicker': 'Кавова спільнота',
      'news.title': 'Залишайся в курсі наших новин.',
      'news.lead': 'Отримуй новини, сезонні пропозиції та приємні кавові новинки.',
      'news.label': 'Електронна пошта',
      'news.hint': 'Формат: you@example.com',
      'news.placeholder': 'Введи свій email',
      'news.submit': 'Підписатися',
      'news.error': 'Будь ласка, введи коректну адресу електронної пошти (наприклад, name@example.com).',
      'news.success': 'Дякуємо! Ти підписався на новини MORNING BREW. Слідкуй за ранковими оновленнями!',
      'footer.desc':
        "Вигадана спешелті кав'ярня, створена як демонстраційний бренд. Кожен ранок заслуговує на кращу каву.",
      'footer.navHeading': 'Навігація',
      'footer.finderLink': 'Підбір кави',
      'footer.hoursHeading': 'Години роботи',
      'footer.weekdays': 'Пн – Пт',
      'footer.sat': 'Субота',
      'footer.sun': 'Неділя',
      'footer.contactHeading': 'Демо-контакти',
      'footer.address': 'вул. Демонстраційна, 12 (умовна адреса)',
      'footer.copyright': '© 2026 MORNING BREW. Вигаданий демонстраційний проєкт.'
    },
    en: {
      pageTitle: 'MORNING BREW — Specialty Coffee House | Every morning deserves a better coffee',
      skip: 'Skip to main content',
      'nav.aria': 'Primary navigation',
      'nav.toggleAria': 'Open navigation menu',
      'nav.menuBtn': 'Menu',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.menu': 'Menu',
      'nav.story': 'Our Story',
      'nav.contact': 'Contact',
      'nav.viewMenu': 'View Menu',
      'hero.title': 'Your perfect morning starts here.',
      'hero.subtitle':
        'Experience the warmth of freshly ground beans, velvety milk texture, and the calm rhythm of an urban coffee house crafted for your best mornings.',
      'hero.ctaPrimary': 'View Menu',
      'hero.ctaSecondary': 'Our Story',
      'hero.meta1': 'Specialty Arabica',
      'hero.meta2': 'Fresh pastry daily',
      'hero.meta3': 'Signature items',
      'discover.kicker': 'Philosophy of Taste',
      'discover.title': 'Discover true coffee',
      'discover.lead':
        'At MORNING BREW, every cup is the result of careful work with single-origin lots, precise roasting, and respect for the time you take for yourself each morning.',
      'discover.adv1Title': 'Carefully selected beans',
      'discover.adv1Desc':
        'We partner with local roasters to select seasonal Arabica lots with a clean, expressive flavor profile.',
      'discover.adv2Title': 'Professional baristas',
      'discover.adv2Desc':
        'Our baristas dial in the grind and extraction every morning to unlock sweetness and balance in every bean.',
      'discover.adv3Title': 'Freshly prepared drinks',
      'discover.adv3Desc':
        'Every order is crafted fresh to order — from classic espresso shots to silky lattes and morning plates.',
      'menu.kicker': 'Enjoy a new blend of coffee style',
      'menu.title': 'Our Menu',
      'menu.lead':
        'Choose classic espresso drinks, signature creations, homemade desserts, or nourishing breakfasts prepared fresh every morning.',
      'menu.tabCoffee': 'Coffee',
      'menu.tabDesserts': 'Desserts',
      'menu.tabBreakfast': 'Breakfast',
      'badge.classic': 'Classic',
      'badge.hit': 'Bestseller',
      'badge.specialty': 'Specialty',
      'badge.delicate': 'Smooth',
      'badge.signature': 'Signature',
      'badge.chocolate': 'Chocolate',
      'badge.dessert': 'Dessert',
      'badge.pastry': 'Pastry',
      'badge.italian': 'Italian Classic',
      'badge.breakfast': 'Breakfast',
      'badge.sweet': 'Sweet',
      'badge.set': 'Set',
      'badge.healthy': 'Healthy Choice',
      'prod.espresso': 'Concentrated shot with notes of dark chocolate, roasted hazelnut, and caramel.',
      'prod.americano': 'Smooth and deep black coffee built on double espresso with a clean finish.',
      'prod.cappuccino': 'A classic balance of rich espresso, steamed milk, and silky microfoam.',
      'prod.flatWhite': 'Double espresso with thin, glossy milk texture for those who appreciate bold coffee flavor.',
      'prod.latte': 'Creamy and delicate drink with generous steamed milk and a mellow espresso base.',
      'prod.caramelLatte': 'House-made salted caramel blended with warm milk and freshly pulled espresso.',
      'prod.mocha': 'Velvety combination of Belgian dark chocolate, espresso, and steamed milk.',
      'prod.cheesecake': 'Creamy baked cheesecake with Madagascar vanilla and a crisp biscuit crust.',
      'prod.brownie': 'Fudgy dark chocolate brownie with espresso notes and walnuts, ideal alongside filter or latte.',
      'prod.croissant': 'Classic flaky butter croissant baked golden each morning with a crisp crust.',
      'prod.tiramisu': 'Airy mascarpone cream, savoiardi biscuits soaked in our espresso, and bitter cocoa.',
      'prod.avocadoToast': 'Toasted sourdough artisan bread, smashed avocado, poached egg, microgreens, and sesame.',
      'prod.pancakes': 'Warm fluffy pancakes topped with vanilla mascarpone, seasonal berries, and maple syrup.',
      'prod.croissantBreakfast': 'Warm butter croissant served with soft scrambled eggs, cream cheese, and fresh greens.',
      'prod.granolaBowl': 'House-baked almond granola with thick Greek yogurt, honey, and fresh seasonal fruit.',
      'finder.kicker': 'Personal Match',
      'finder.title': 'Find your perfect coffee',
      'finder.lead': 'Answer a couple of quick questions and we will recommend a drink tailored to you.',
      'finder.q1': '1. What mood are you in?',
      'finder.m1Title': 'I need energy',
      'finder.m1Note': 'A bright start and clear focus',
      'finder.m2Title': 'I want to relax',
      'finder.m2Note': 'A cozy, unhurried pause',
      'finder.m3Title': 'I want something sweet',
      'finder.m3Note': 'A dessert-like treat in a cup',
      'finder.q2': '2. What flavor do you prefer?',
      'finder.f1Title': 'Soft and creamy',
      'finder.f1Note': 'Velvety milk texture',
      'finder.f2Title': 'Strong and intense',
      'finder.f2Note': 'Bold roasted bean character',
      'finder.f3Title': 'Sweet and delicate',
      'finder.f3Note': 'Caramel or chocolate notes',
      'finder.viewInMenu': 'View in Menu',
      'story.kicker': 'Our Story',
      'story.title': 'A place where morning has taste and calm',
      'story.p1':
        'MORNING BREW began with a simple idea: to create an urban coffee house you visit not just for caffeine, but for a quiet sense of comfort before a big day.',
      'story.p2':
        'We started with a small roastery and a handful of beloved recipes. Today, we welcome guests every morning with fresh espresso, warm pastries, and unhurried moments at the bar.',
      'story.quote':
        '“Bean quality, precision of craft, and a calm atmosphere — three things we never compromise on.”',
      'reviews.kicker': 'Guest Impressions',
      'reviews.title': 'What people say about our mornings',
      'reviews.note': 'Fictional demonstration testimonials created to showcase the café concept.',
      'news.kicker': 'Coffee Community',
      'news.title': 'Stay up to date with our news.',
      'news.lead': 'Receive updates, seasonal specials, and fresh coffee releases.',
      'news.label': 'Email address',
      'news.hint': 'Format: you@example.com',
      'news.placeholder': 'Enter your email',
      'news.submit': 'Subscribe',
      'news.error': 'Please enter a valid email address (for example, name@example.com).',
      'news.success': 'Thank you! You have subscribed to MORNING BREW updates.',
      'footer.desc':
        'A fictional specialty coffee house created as a demonstration brand. Every morning deserves a better coffee.',
      'footer.navHeading': 'Navigation',
      'footer.finderLink': 'Coffee Finder',
      'footer.hoursHeading': 'Opening Hours',
      'footer.weekdays': 'Mon – Fri',
      'footer.sat': 'Saturday',
      'footer.sun': 'Sunday',
      'footer.contactHeading': 'Demo Contact',
      'footer.address': '12 Demonstration St (fictional address)',
      'footer.copyright': '© 2026 MORNING BREW. Fictional demonstration project.'
    }
  };

  let currentLang = localStorage.getItem('morning-brew-lang') === 'en' ? 'en' : 'uk';

  /* ========================================================================
     3. RESPONSIVE HEADER NAVIGATION (ResizeObserver + Popover)
     ======================================================================== */
  const siteHeader = document.querySelector('.site-header');
  const headerInner = document.querySelector('.header-inner');
  const menuButton = document.querySelector('.menu-button');
  const siteMenu = document.getElementById('site-menu');
  let updateNavLayout = () => {};

  if (siteHeader && headerInner && menuButton && siteMenu) {
    let lastCollapsedWidth = 0;

    updateNavLayout = () => {
      const wasWide = siteHeader.classList.contains('is-wide');
      const currentWidth = siteHeader.clientWidth;

      if (!wasWide && currentWidth <= lastCollapsedWidth && lastCollapsedWidth > 0) {
        return;
      }

      const wasOpen = !wasWide && siteMenu.matches(':popover-open, .\\:popover-open');

      siteHeader.classList.add('is-measuring');
      siteHeader.classList.add('is-wide');
      siteMenu.removeAttribute('popover');

      const fits = window.innerWidth >= 960 && headerInner.scrollWidth <= headerInner.clientWidth;

      if (fits) {
        lastCollapsedWidth = 0;
        menuButton.setAttribute('aria-expanded', 'false');
      } else {
        siteHeader.classList.remove('is-wide');
        siteMenu.setAttribute('popover', 'auto');
        lastCollapsedWidth = currentWidth;
        if (wasOpen && typeof siteMenu.showPopover === 'function') {
          try {
            siteMenu.showPopover();
          } catch {
            // Ignore if already open or polyfill not ready
          }
        }
      }

      requestAnimationFrame(() => {
        siteHeader.classList.remove('is-measuring');
      });
    };

    const navObserver = new ResizeObserver(() => {
      updateNavLayout();
    });
    navObserver.observe(siteHeader);
    navObserver.observe(siteMenu);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateNavLayout);
    }
    updateNavLayout();

    siteMenu.addEventListener('toggle', (event) => {
      const isOpen = event.newState === 'open';
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    siteMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (!siteHeader.classList.contains('is-wide') && typeof siteMenu.hidePopover === 'function') {
          try {
            siteMenu.hidePopover();
          } catch {
            // Ignore if already closed
          }
        }
      });
    });

    const navLinks = Array.from(siteMenu.querySelectorAll('a[href^="#"]'));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

          if (!visible) return;
          const activeId = `#${visible.target.id}`;
          navLinks.forEach((link) => {
            if (link.getAttribute('href') === activeId) {
              link.setAttribute('aria-current', 'page');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.4] }
      );

      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  /* ========================================================================
     4. MENU CATEGORY TABS (Accessible tabs + beforematch + smooth transition)
     ======================================================================== */
  const tablist = document.querySelector('.menu-tablist');
  const tabs = tablist ? Array.from(tablist.querySelectorAll('[role="tab"]')) : [];
  const panels = Array.from(document.querySelectorAll('.menu-panel[role="tabpanel"]'));

  const selectTab = (targetTab, { focus = false } = {}) => {
    if (!targetTab) return;

    tabs.forEach((tab) => {
      const isSelected = tab === targetTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.toggleAttribute('focusgroupstart', isSelected);
    });

    panels.forEach((panel) => {
      const isMatch = panel.getAttribute('aria-labelledby') === targetTab.id;
      if (isMatch) {
        panel.removeAttribute('hidden');
        panel.classList.remove('is-entering');
        void panel.offsetWidth;
        panel.classList.add('is-entering');
      } else {
        panel.setAttribute('hidden', 'until-found');
        panel.classList.remove('is-entering');
      }
    });

    if (focus) {
      targetTab.focus();
    }
  };

  if (tabs.length && panels.length) {
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        selectTab(tab);
      });

      tab.addEventListener('keydown', (event) => {
        if (Object.hasOwn(HTMLElement.prototype, 'focusGroup')) return;
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          selectTab(tabs[nextIndex], { focus: true });
        }
      });
    });

    panels.forEach((panel) => {
      panel.addEventListener('beforematch', () => {
        const ownerTab = document.getElementById(panel.getAttribute('aria-labelledby'));
        if (ownerTab) selectTab(ownerTab);
      });
    });
  }

  /* ========================================================================
     5. INTERACTIVE COFFEE FINDER
     ======================================================================== */
  const finderForm = document.getElementById('coffee-finder-form');
  const finderImg = document.getElementById('finder-img');
  const finderBadge = document.getElementById('finder-badge');
  const finderReason = document.getElementById('finder-reason');
  const finderName = document.getElementById('finder-name');
  const finderPrice = document.getElementById('finder-price');
  const finderDesc = document.getElementById('finder-desc');
  const finderViewBtn = document.getElementById('finder-view-menu');

  const coffeeCatalog = {
    espresso: {
      id: 'espresso',
      name: 'Espresso',
      price: '75 ₴',
      image: 'https://images.unsplash.com/photo-1530798985-ca4c54a2f42a?auto=format&fit=crop&w=800&q=80',
      descKey: 'prod.espresso'
    },
    americano: {
      id: 'americano',
      name: 'Americano',
      price: '85 ₴',
      image: 'https://images.unsplash.com/photo-1566250298897-6747352c0e9c?auto=format&fit=crop&w=800&q=80',
      descKey: 'prod.americano'
    },
    cappuccino: {
      id: 'cappuccino',
      name: 'Cappuccino',
      price: '105 ₴',
      image: 'https://images.unsplash.com/photo-1769138886284-34d3d68f4ba5?auto=format&fit=crop&w=800&q=80',
      descKey: 'prod.cappuccino'
    },
    'flat-white': {
      id: 'flat-white',
      name: 'Flat White',
      price: '115 ₴',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
      descKey: 'prod.flatWhite'
    },
    latte: {
      id: 'latte',
      name: 'Latte',
      price: '110 ₴',
      image: 'https://images.unsplash.com/photo-1755259332196-e3dbce661ff2?auto=format&fit=crop&w=800&q=80',
      descKey: 'prod.latte'
    },
    'caramel-latte': {
      id: 'caramel-latte',
      name: 'Caramel Latte',
      price: '125 ₴',
      image: 'https://images.unsplash.com/photo-1753069490868-0b9d8b62b1b2?auto=format&fit=crop&w=800&q=80',
      descKey: 'prod.caramelLatte'
    },
    mocha: {
      id: 'mocha',
      name: 'Mocha',
      price: '130 ₴',
      image: 'https://images.unsplash.com/photo-1513806448456-9b25163a814f?auto=format&fit=crop&w=800&q=80',
      descKey: 'prod.mocha'
    }
  };

  const recommendationMatrix = {
    'energy|creamy': {
      coffee: 'flat-white',
      uk: {
        badge: 'Бадьорість + баланс',
        reason: 'Подвійна порція еспресо зарядить енергією, а тонка молочна піна збереже м’якість.'
      },
      en: {
        badge: 'Energy + Balance',
        reason: 'A double espresso shot boosts your focus while silky microfoam keeps it smooth.'
      }
    },
    'energy|intense': {
      coffee: 'espresso',
      uk: {
        badge: 'Чиста енергія',
        reason: 'Максимум концентрації та яскравий кавовий характер для впевненого старту дня.'
      },
      en: {
        badge: 'Pure Energy',
        reason: 'Maximum intensity and bold coffee character for a confident start to your day.'
      }
    },
    'energy|sweet': {
      coffee: 'mocha',
      uk: {
        badge: 'Енергія з какао',
        reason: 'Темний бельгійський шоколад та еспресо додають тонусу і легкого десертного настрою.'
      },
      en: {
        badge: 'Cocoa Boost',
        reason: 'Belgian dark chocolate and espresso bring gentle energy with a comforting sweetness.'
      }
    },
    'relax|creamy': {
      coffee: 'latte',
      uk: {
        badge: 'Ніжна пауза',
        reason: 'Велика порція теплого молока огортає м’яким смаком і допомагає сповільнитись.'
      },
      en: {
        badge: 'Gentle Pause',
        reason: 'Generous steamed milk wraps you in a mellow flavor made for slowing down.'
      }
    },
    'relax|intense': {
      coffee: 'americano',
      uk: {
        badge: 'Спокійна класика',
        reason: 'Чистий, глибокий смак чорної кави, який приємно смакувати неквапливо.'
      },
      en: {
        badge: 'Calm Classic',
        reason: 'Clean, deep black coffee meant to be sipped slowly at your own pace.'
      }
    },
    'relax|sweet': {
      coffee: 'cappuccino',
      uk: {
        badge: 'Затишний баланс',
        reason: 'Природна солодкість збитого молока та оксамитова піна для комфортного перепочинку.'
      },
      en: {
        badge: 'Cozy Balance',
        reason: 'Natural sweetness of steamed milk and velvety foam for a comforting break.'
      }
    },
    'sweet|creamy': {
      coffee: 'cappuccino',
      uk: {
        badge: 'Вершкова гармонія',
        reason: 'Пишна молочна піна та делікатна солодкість роблять кожен ковток особливим.'
      },
      en: {
        badge: 'Creamy Harmony',
        reason: 'Rich milk foam and subtle sweetness make every sip feel like a treat.'
      }
    },
    'sweet|intense': {
      coffee: 'mocha',
      uk: {
        badge: 'Глибокий шоколад',
        reason: 'Насичений темний шоколад підкреслює виразність еспресо без зайвої приторності.'
      },
      en: {
        badge: 'Deep Chocolate',
        reason: 'Rich dark chocolate complements bold espresso without being overly sweet.'
      }
    },
    'sweet|sweet': {
      coffee: 'caramel-latte',
      uk: {
        badge: 'Солодкий фаворит',
        reason: 'Домашня солона карамель і вершкове молоко — ідеальне поєднання для солодкої миті.'
      },
      en: {
        badge: 'Sweet Favorite',
        reason: 'House-made salted caramel and creamy milk — an ideal match for a sweet moment.'
      }
    }
  };

  const updateRecommendation = () => {
    if (!finderForm) return;
    const mood = finderForm.querySelector('input[name="mood"]:checked')?.value || 'energy';
    const flavor = finderForm.querySelector('input[name="flavor"]:checked')?.value || 'creamy';
    const match = recommendationMatrix[`${mood}|${flavor}`] || recommendationMatrix['energy|creamy'];
    const item = coffeeCatalog[match.coffee];
    const copy = match[currentLang] || match.uk;

    if (!item) return;
    finderImg.src = item.image;
    finderImg.alt = currentLang === 'en' ? `Recommended drink ${item.name}` : `Рекомендований напій ${item.name}`;
    finderBadge.textContent = copy.badge;
    finderReason.textContent = copy.reason;
    finderName.textContent = item.name;
    finderPrice.textContent = item.price;
    finderDesc.textContent = translations[currentLang][item.descKey] || '';
    finderViewBtn.dataset.targetProduct = item.id;
  };

  if (finderForm && finderViewBtn) {
    finderForm.addEventListener('change', updateRecommendation);

    finderViewBtn.addEventListener('click', () => {
      const coffeeTab = document.getElementById('tab-coffee');
      if (coffeeTab) selectTab(coffeeTab);

      const targetId = finderViewBtn.dataset.targetProduct;
      const targetCard = document.querySelector(`.product-card[data-product-id="${targetId}"]`);
      const menuSection = document.getElementById('menu');

      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.querySelectorAll('.product-card.is-highlighted').forEach((card) => {
          card.classList.remove('is-highlighted');
        });
        targetCard.classList.add('is-highlighted');
        setTimeout(() => targetCard.classList.remove('is-highlighted'), 2600);
      } else if (menuSection) {
        menuSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ========================================================================
     6. CUSTOMER REVIEWS SWITCHER (Fictional Demo Testimonials)
     ======================================================================== */
  const testimonials = {
    uk: [
      {
        quote:
          'Тут готують найкращий флет вайт у місті. Світлий інтер’єр, уважний бариста і теплий круасан зранку миттєво задають правильний настрій на весь день.',
        author: 'Олена Коваленко',
        role: 'Архітекторка • Демонстраційний відгук'
      },
      {
        quote:
          'Дуже люблю приходити в MORNING BREW перед роботою. Особливо вражає, як бариста підказують зерно під настрій — мій улюблений вибір тепер карамельне лате.',
        author: 'Максим Дорошенко',
        role: 'Продуктовий дизайнер • Демонстраційний відгук'
      },
      {
        quote:
          'Затишна тиша зранку, авокадо-тост із яйцем пашот та ідеальне еспресо. Це те місце, куди хочеться повертатися щодня без жодного приводу.',
        author: 'Ірина Савченко',
        role: 'Редакторка • Демонстраційний відгук'
      }
    ],
    en: [
      {
        quote:
          'They make the best flat white in town. The warm interior, attentive baristas, and a fresh morning croissant instantly set the right tone for the whole day.',
        author: 'Olena Kovalenko',
        role: 'Architect • Demonstration Review'
      },
      {
        quote:
          'I love stopping by MORNING BREW before work. It is amazing how the baristas match beans to your mood — Caramel Latte is my go-to now.',
        author: 'Maksym Doroshenko',
        role: 'Product Designer • Demonstration Review'
      },
      {
        quote:
          'Calm morning atmosphere, avocado toast with a poached egg, and a spotless espresso shot. It is the kind of place you want to return to every single day.',
        author: 'Iryna Savchenko',
        role: 'Editor • Demonstration Review'
      }
    ]
  };

  let activeReviewIndex = 0;
  const reviewQuote = document.getElementById('review-quote');
  const reviewAuthor = document.getElementById('review-author');
  const reviewRole = document.getElementById('review-role');
  const reviewDots = Array.from(document.querySelectorAll('.testimonial-dot'));

  const renderTestimonial = (idx) => {
    const list = testimonials[currentLang] || testimonials.uk;
    const item = list[idx];
    if (!item || !reviewQuote || !reviewAuthor || !reviewRole) return;

    activeReviewIndex = idx;
    reviewQuote.textContent = item.quote;
    reviewAuthor.textContent = item.author;
    reviewRole.textContent = item.role;

    reviewDots.forEach((d) => {
      const active = Number(d.dataset.reviewIndex) === idx;
      d.classList.toggle('is-active', active);
      d.setAttribute('aria-pressed', String(active));
    });
  };

  if (reviewDots.length) {
    reviewDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        renderTestimonial(Number(dot.dataset.reviewIndex));
      });
    });
  }

  /* ========================================================================
     7. APPLY LANGUAGE & TOGGLE HANDLER
     ======================================================================== */
  const langToggleBtn = document.getElementById('lang-toggle');

  const applyLanguage = (lang) => {
    currentLang = lang === 'en' ? 'en' : 'uk';
    localStorage.setItem('morning-brew-lang', currentLang);
    document.documentElement.lang = currentLang;

    const dict = translations[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    if (langToggleBtn) {
      langToggleBtn.setAttribute(
        'aria-label',
        currentLang === 'uk' ? 'Switch language to English' : 'Перемкнути мову на українську'
      );
      langToggleBtn.querySelectorAll('[data-lang-code]').forEach((span) => {
        span.classList.toggle('is-active', span.dataset.langCode === currentLang);
      });
    }

    updateRecommendation();
    renderTestimonial(activeReviewIndex);
    updateNavLayout();
  };

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'uk' ? 'en' : 'uk');
    });
  }

  applyLanguage(currentLang);

  /* ========================================================================
     8. NEWSLETTER EMAIL VALIDATION (validate-input-after-interaction)
     ======================================================================== */
  const newsletterForm = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const errorMsg = document.getElementById('newsletter-error');
  const successMsg = document.getElementById('newsletter-success');

  if (newsletterForm && emailInput && errorMsg && successMsg) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const linkError = (shown) => {
      const errorId = emailInput.dataset.error;
      if (!errorId) return;
      const ids = (emailInput.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) emailInput.setAttribute('aria-describedby', ids.join(' '));
      else emailInput.removeAttribute('aria-describedby');
    };

    const setFieldInvalid = (isInvalid) => {
      emailInput.classList.toggle('user-invalid-fallback', isInvalid);
      emailInput.classList.toggle('user-valid-fallback', !isInvalid && emailInput.value.trim() !== '');
      emailInput.setAttribute('aria-invalid', String(isInvalid));
      errorMsg.classList.toggle('is-visible', isInvalid);
      linkError(isInvalid);
    };

    emailInput.setAttribute('aria-invalid', 'false');

    let hasBlurred = false;
    emailInput.addEventListener('blur', () => {
      hasBlurred = true;
      const val = emailInput.value.trim();
      if (val !== '') {
        setFieldInvalid(!emailPattern.test(val));
      }
    });

    emailInput.addEventListener('input', () => {
      successMsg.hidden = true;
      if (hasBlurred || emailInput.classList.contains('user-invalid-fallback')) {
        const val = emailInput.value.trim();
        setFieldInvalid(!emailPattern.test(val));
      }
    });

    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      hasBlurred = true;
      const val = emailInput.value.trim();
      const isValid = emailPattern.test(val);

      if (!isValid) {
        setFieldInvalid(true);
        successMsg.hidden = true;
        emailInput.focus();
        return;
      }

      setFieldInvalid(false);
      successMsg.hidden = false;
      newsletterForm.reset();
      emailInput.classList.remove('user-valid-fallback');
      hasBlurred = false;
    });
  }

  /* ========================================================================
     9. SUBTLE SCROLL REVEAL
     ======================================================================== */
  const revealNodes = document.querySelectorAll('.reveal');
  if (revealNodes.length && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal-ready');
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealNodes.forEach((node) => revealObserver.observe(node));
  }
})();
