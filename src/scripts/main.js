const closestElement = (target, selector) => {
  const el = target instanceof Element ? target.closest(selector) : null;
  return el instanceof HTMLElement ? el : null;
};

const syncCurrentStep = (container, step) => {
  if(!(container instanceof HTMLElement)) return;
  container.querySelectorAll("[data-step]").forEach(el => {
    if(el.dataset.step === step) el.setAttribute("aria-current", "step");
    else el.removeAttribute("aria-current");
  });
};

const initTabs = ({tabContainer, getOrientation = () => "horizontal", onSelect}) => {
  if(!(tabContainer instanceof HTMLElement)) return;
  const tabs = Array.from(tabContainer.querySelectorAll('[role="tab"]'));

  const selectTab = (selectedTab) => {
    tabs.forEach(tab => {
      if(tab === selectedTab) {
        tab.setAttribute("aria-selected", "true");
        tab.setAttribute("tabindex", "0");
      } else {
        tab.setAttribute("aria-selected", "false");
        tab.setAttribute("tabindex", "-1");
      }
    });
    onSelect(selectedTab);
  };

  tabContainer.addEventListener("click", e => {
    const tab = closestElement(e.target, '[role="tab"]');
    if(!(tab instanceof HTMLButtonElement)) return;
    if(tab.getAttribute("aria-selected") === "true") return;
    selectTab(tab);
  });

  tabContainer.addEventListener("keydown", e => {
    const currentTab = closestElement(e.target, '[role="tab"]');
    if(!(currentTab instanceof HTMLButtonElement)) return;

    const currentIndex = tabs.indexOf(currentTab);
    if(currentIndex === -1) return;

    const isVertical = getOrientation() === "vertical";
    let nextIndex = null;

    switch(e.key) {
      case "ArrowRight":
        if(!isVertical) nextIndex = (currentIndex + 1) % tabs.length;
        break;
      case "ArrowLeft":
        if(!isVertical) nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        break;
      case "ArrowDown":
        if(isVertical) nextIndex = (currentIndex + 1) % tabs.length;
        break;
      case "ArrowUp":
        if(isVertical) nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }
    if(nextIndex === null) return;

    e.preventDefault();
    const nextTab = tabs[nextIndex];
    nextTab.focus();
    if(nextTab.getAttribute("aria-selected") !== "true") selectTab(nextTab);
  });
};

const initMenu= () => {
  const header = document.querySelector(".site-header");
  const burger = document.querySelector(".site-header__burger");
  const main = document.querySelector("main");
  if(!(header instanceof HTMLElement) || !(burger instanceof HTMLButtonElement) || !(main instanceof HTMLElement)) return;

  const handleScroll = () => header.classList.toggle("site-header--scrolled", window.scrollY > 0);
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
  
  const isMenuOpen = () => header.classList.contains("is-menu-open");
  const setMenu = (open) => {
    header.classList.toggle("is-menu-open", open);
    burger.ariaLabel = open ? "Закрыть меню" : "Открыть меню";
    burger.ariaExpanded = open ? "true" : "false";
    document.documentElement.classList.toggle("no-scroll", open);
    main.inert = open;
  };
  
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && isMenuOpen()) {
      setMenu(false);
      burger.focus();
    }
  });
  
  const desktop = window.matchMedia("(min-width: 1200px)");
  desktop.addEventListener("change", e => {
    if (e.matches) setMenu(false);
  });
  
  burger.addEventListener("click", () => setMenu(!isMenuOpen()));
  
  header.addEventListener("click", e => {
    const link = closestElement(e.target, "a[href]");
    if (!link) return;
    if (link.hasAttribute("data-keep-menu-open")) return;
    setMenu(false);
  });
};

const initContactProtection = () => {
  const section = document.querySelector(".contact-protection");
  if(!(section instanceof HTMLElement)) return;

  const stepsData = {
    "1": {
      header: "01 — 03",
      stage: {
        eyebrow: "01 / ОБЪЕКТ В КАТАЛОГЕ",
        step: "01",
        title: "Видно всё важное.",
        body: "Кроме личного номера."
      },
      announce: "Шаг 1 из 3. Покупатель находит объект. Видит фото, цену, описание и важные характеристики."
    },
    "2": {
      header: "02 — 03",
      stage: {
        eyebrow: "02 / СВЯЗЬ ЧЕРЕЗ SUPERBAZA",
        step: "02",
        title: "Связывается через SUPERBAZA",
        body: "Использует предусмотренную платформой связь, а не публичный номер."
      },
      announce: "Шаг 2 из 3. Связывается через SUPERBAZA. Использует предусмотренную платформой связь, а не публичный номер."
    },
    "3": {
      header: "03 — 03",
      stage: {
        eyebrow: "03 / ПОЛУЧЕНИЕ ОБРАЩЕНИЯ",
        step: "03",
        title: "Ты получаешь обращение",
        body: "Обсуждаешь сделку, сохраняя личный контакт вне карточки."
      },
      announce: "Шаг 3 из 3. Ты получаешь обращение. Обсуждаешь сделку, сохраняя личный контакт вне карточки."
    },
  };

  const headerStep = section.querySelector(".contact-protection__stage-head-step");
  const stageEyebrow = section.querySelector(".contact-protection__scene-eyebrow");
  const stageStep = section.querySelector(".contact-protection__scene-number");
  const stageTitle = section.querySelector(".contact-protection__scene-title");
  const stageBody = section.querySelector(".contact-protection__scene-body");
  const status = section.querySelector(".contact-protection__stage-status");
  if(
    !(headerStep instanceof HTMLElement) ||
    !(stageEyebrow instanceof HTMLElement) ||
    !(stageStep instanceof HTMLElement) ||
    !(stageTitle instanceof HTMLElement) ||
    !(stageBody instanceof HTMLElement) ||
    !(status instanceof HTMLElement)
  ) return;

  const setActiveStep = (step, { announce = false } = {}) => {
    const data = stepsData[step];
    if(!data) return;
    if(section.dataset.activeStep === step) return;
    section.dataset.activeStep = step;

    headerStep.textContent = data.header;
    stageEyebrow.textContent = data.stage.eyebrow;
    stageStep.textContent = data.stage.step;
    stageTitle.textContent = data.stage.title;
    stageBody.textContent = data.stage.body;

    syncCurrentStep(section, step);

    if(announce) status.textContent = data.announce;
  };

  section.addEventListener("click", e => {
    const button = closestElement(e.target, "button[data-step]");
    if(!(button instanceof HTMLButtonElement)) return;
    setActiveStep(button.dataset.step, { announce: true });
  });

  setActiveStep("1");
};

const initObjectStory = () => {
  const section = document.querySelector(".object-story");
  if(!(section instanceof HTMLElement)) return;

  const steps = section.querySelector(".object-story__steps");
  const index = section.querySelector(".object-story__counter-index");
  if(!(steps instanceof HTMLElement) || !(index instanceof HTMLElement)) return;

  const setStep = (step) => {
    if(!step) return;
    index.textContent = step;
    syncCurrentStep(steps, step);
  };
  
  steps.addEventListener("click", e => {
    const button = closestElement(e.target, "button[data-step]");
    if(!(button instanceof HTMLButtonElement)) return;
    setStep(button.dataset.step);
  });
};

const initReels = () => {
  const section = document.querySelector(".reels");
  if(!(section instanceof HTMLElement)) return;

  const gallery = section.querySelector(".reels-gallery");
  if(!(gallery instanceof HTMLElement)) return;

  const reels = Array.from(gallery.querySelectorAll(".reels-gallery__item"))
    .filter(reel => reel instanceof HTMLElement);
  const fixedQuery = window.matchMedia("(min-width: 900px)");
  let rafId = 0;

  const syncActive = () => {
    if (fixedQuery.matches) {
      reels.forEach((reel) => reel.removeAttribute("inert"));
      return;
    }
    let active = 0, min = Infinity;
    const center = gallery.scrollLeft + gallery.clientWidth / 2;

    reels.forEach((reel, i) => {
      const d = Math.abs(reel.offsetLeft + reel.clientWidth / 2 - center);
      if(d < min) {
        min = d;
        active = i;
      }
    });
    reels.forEach((reel, i) => {
      reel.dataset.position = i === active ? "active" : i < active ? "left" : "right";
      reel.toggleAttribute("inert", i !== active);
    });
  };

  const onScroll = () => {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      syncActive();
    });
  };

  gallery.addEventListener("scroll", onScroll, { passive: true });
  fixedQuery.addEventListener("change", syncActive);
  syncActive();
};

const initInteractiveStory = () => {
  const section = document.querySelector(".interactive-story");
  if(!(section instanceof HTMLElement)) return;

  const steps = section.querySelector(".interactive-story__steps");
  const index = section.querySelector(".interactive-story__counter-index");
  if(!(steps instanceof HTMLElement) || !(index instanceof HTMLElement)) return;

  const setStep = (step) => {
    if (!step) return;
    index.textContent = step;
    syncCurrentStep(steps, step);
  };

  steps.addEventListener("click", e => {
    const button = closestElement(e.target, "button[data-step]");
    if(!(button instanceof HTMLButtonElement)) return;
    setStep(button.dataset.step);
  });
};

const initListingPreview = () => { 
  const section = document.querySelector(".listing-preview");
  if(!(section instanceof HTMLElement)) return;

  const currentImage = section.querySelector(".listing-preview__img--current");
  const nextImage = section.querySelector(".listing-preview__img--next");
  const scenes = section.querySelector(".listing-preview__scenes");
  const lead = section.querySelector(".listing-preview__lead");
  const cardDesc = section.querySelector(".listing-preview__card-desc");
  const cardMeta = section.querySelector(".listing-preview__card-meta");
  const cardPrice = section.querySelector(".listing-preview__card-price");
  const tabPanel = section.querySelector("#listing-preview-tabpanel");
  if(
    !(currentImage instanceof HTMLImageElement) ||
    !(nextImage instanceof HTMLImageElement) ||
    !(scenes instanceof HTMLElement) ||
    !(lead instanceof HTMLElement) ||
    !(cardDesc instanceof HTMLElement) ||
    !(cardMeta instanceof HTMLElement) ||
    !(cardPrice instanceof HTMLElement) ||
    !(tabPanel instanceof HTMLElement)
  ) return;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  
  const scenesData = {
    "interior": {
      img: "src/assets/images/apartment-interior.jpg",
      alt: "Светлая гостиная квартиры с панорамными окнами",
      lead: "Хорошие фотографии, ясная цена и честное описание помогают человеку представить свою жизнь в новом месте. А твой личный контакт остаётся вне публичной карточки.",
      cardDesc: "Панорамные окна · светлая гостиная",
      cardMeta: "Квартира · Москва · 72 м²",
      cardPrice: "18 900 000 ₽"
    },
    "architecture": {
      img: "src/assets/images/apartment.jpg",
      alt: "Фасад здания с панорамными окнами",
      lead: "Описание квартиры.",
      cardDesc: "Панорамные окна · красивый фасад",
      cardMeta: "Квартира · Москва · 72 м²",
      cardPrice: "18 900 000 ₽"
    },
    "house": {
      img: "src/assets/images/house.jpg",
      alt: "Загородный дом",
      lead: "Описание дома.",
      cardDesc: "Своя крепость · русская мечта",
      cardMeta: "Дом · Московская область · 180 м²",
      cardPrice: "24 500 000 ₽"
    }
  };
  
  let pendingScene = null;

  const finishFade = () => {
    if(!pendingScene) return;
    const data = scenesData[pendingScene];
    pendingScene = null;
    if(!data) return;

    currentImage.src = data.img;
    currentImage.alt = data.alt;
    nextImage.style.transition = "none";
    nextImage.classList.remove("listing-preview__img--visible");
    void nextImage.offsetWidth;
    nextImage.style.transition = "";
  };

  nextImage.addEventListener("transitionend", (event) => {
    if(event.propertyName !== "opacity") return;
    finishFade();
  });

  const update = (scene) => {
    const data = scenesData[scene];
    if(!data) return;

    lead.textContent = data.lead;
    cardDesc.textContent = data.cardDesc;
    cardMeta.textContent = data.cardMeta;
    cardPrice.textContent = data.cardPrice;

    if(reducedMotionQuery.matches) {
      pendingScene = null;
      nextImage.classList.remove("listing-preview__img--visible");
      currentImage.src = data.img;
      currentImage.alt = data.alt;
      return;
    }

    if(nextImage.classList.contains("listing-preview__img--visible")) finishFade();

    pendingScene = scene;
    nextImage.src = data.img;
    void nextImage.offsetWidth;
    nextImage.classList.add("listing-preview__img--visible");
  };

  const onTabSelect = tab => {
    tabPanel.setAttribute("aria-labelledby", tab.id);
    update(tab.dataset.scene);
  };

  const horizontalQuery = window.matchMedia("(min-width: 465px)");

  const syncOrientation = () => {
    scenes.setAttribute(
      "aria-orientation",
      horizontalQuery.matches ? "horizontal" : "vertical"
    );
  };

  syncOrientation();
  horizontalQuery.addEventListener("change", syncOrientation);

  initTabs({tabContainer: scenes, getOrientation: () => horizontalQuery.matches ? "horizontal" : "vertical", onSelect: onTabSelect});
};

const initPublish = () => {
  const section = document.querySelector(".publish");
  if(!(section instanceof HTMLElement)) return;
  
  const data = {
    "apartment": {
      img: "src/assets/images/apartment-interior.jpg",
      title: "Квартира с панорамными окнами"
    },
    "house": {
      img: "src/assets/images/apartment.jpg",
      title: "Загородный дом"
    },
    "sector": {
      img: "src/assets/images/sector.jpg",
      title: "Участок"
    },
    "commerce": {
      img: "src/assets/images/commertial.jpg",
      title: "Коммерция"
    }
  };

  const form = section.querySelector(".publish__form");
  const previewImg = section.querySelector(".publish__preview-img");
  const previewTitle = section.querySelector(".publish__summary-title");
  const previewLocation = section.querySelector(".publish__preview-location");
  const previewPrice = section.querySelector(".publish__summary-price");
  if(
    !(form instanceof HTMLElement) ||
    !(previewImg instanceof HTMLImageElement) ||
    !(previewTitle instanceof HTMLElement) ||
    !(previewLocation instanceof HTMLElement) ||
    !(previewPrice instanceof HTMLElement)
  ) return;

  const syncPreview = ({img, title, location, price}) => {
    if(img) previewImg.src = img;
    if(title) previewTitle.textContent = title;
    if(location !== undefined) {
      previewLocation.textContent = location
        ? `${location} · Карточка объявления`
        : "Местоположение не указано";
    }
    if(price !== undefined) {
      previewPrice.textContent = price ? `${price} ₽` : "Цена не указана";
    }
  };

  const formatPrice = (digits) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  form.addEventListener("input", e => {
    const input = e.target;
    if(!(input instanceof HTMLInputElement)) return;

    if(input.type === "radio") {
      const item = data[input.value];
      if(!item) return;
      syncPreview({img: item.img, title: item.title});
      return;
    }  
    if (input.id === "publish-city") {
      syncPreview({location: input.value.trim()});
      return;
    }  
    if (input.id === "publish-price") {
      const digits = input.value
        .replace(/\D/g, "")
        .replace(/^0+(?=\d)/, "")
        .slice(0, 12);
      input.value = digits;
      syncPreview({price: formatPrice(digits)});
      return;
    } 
  });
};

const initDashboard = () => {
  const section = document.querySelector(".dashboard");
  if(!(section instanceof HTMLElement)) return;
  const tabsContainer = section.querySelector(".dashboard__tabs");
  if(!(tabsContainer instanceof HTMLElement)) return;
  const tabs = Array.from(tabsContainer.querySelectorAll('[role="tab"]'));
  const panels = Array.from(section.querySelectorAll('.dashboard__panel[role="tabpanel"]'));
  const tabDot = section.querySelector(".dashboard__tab-dot");
  const inbox = section.querySelector(".dashboard__inbox");

  const selectTab = (tab) => {
    if(!(tab instanceof HTMLButtonElement) || !tabs.includes(tab)) return;

    const panelId = tab.getAttribute("aria-controls");
    panels.forEach(panel => {
      const isActive = panel.id === panelId;
      panel.classList.toggle("dashboard__panel--active", isActive);
    });

    if(panelId === "dashboard-panel-requests") {
      if(inbox instanceof HTMLElement) inbox.style.display = "none";
      tabDot?.classList.remove("dashboard__tab-dot--active");
    }
  };

  initTabs({tabContainer: tabsContainer, onSelect: selectTab});
};

const init = () => {
  initMenu();
  initContactProtection();
  initObjectStory();
  initReels();
  initInteractiveStory();
  initListingPreview();
  initPublish();
  initDashboard();
};

init();
