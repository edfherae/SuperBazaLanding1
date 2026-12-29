const main = document.querySelector("main");
const burger = document.querySelector(".site-header__burger");
const header = document.querySelector(".site-header");

const handleScroll = () =>
  header.classList.toggle("site-header--scrolled", window.scrollY > 0);
window.addEventListener("scroll", handleScroll);

const isMenuOpen = () => header.classList.contains("is-menu-open");
const setMenu = (open) => {
  header.classList.toggle("is-menu-open", open);
  burger.ariaLabel = open ? "Закрыть меню" : "Открыть меню";
  burger.ariaExpanded = open ? "true" : "false";
  if(!open  && burger instanceof HTMLElement) burger.focus();
  document.documentElement.classList.toggle("no-scroll", open);
  if(main) main.inert = open;
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isMenuOpen()) setMenu(false);
});

const desktop = window.matchMedia("(min-width: 1200px)");
desktop.addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

burger.addEventListener("click", () => setMenu(!isMenuOpen()));

header.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  const link = target.closest("a[href]");
  if (!link) return;
  if (link.hasAttribute("data-keep-menu-open")) return;
  setMenu(false);
});


//---------- Contact protection ----------//

const stepsData = {
  "1": {
    header: "01 — 03",
    stage: {
      eyebrow: "01 / ОБЪЕКТ В КАТАЛОГЕ",
      step: "01",
      title: "Видно всё важное.",
      body: "Кроме личного номера."
    }
  },
  "2": {
    header: "02 — 03",
    stage: {
      eyebrow: "02 / СВЯЗЬ ЧЕРЕЗ SUPERBAZA",
      step: "02",
      title: "Связывается через SUPERBAZA",
      body: "Использует предусмотренную платформой связь, а не публичный номер."
    }
  },
  "3": {
    header: "03 — 03",
    stage: {
      eyebrow: "03 / ПОЛУЧЕНИЕ ОБРАЩЕНИЯ",
      step: "03",
      title: "Ты получаешь обращение",
      body: "Обсуждаешь сделку, сохраняя личный контакт вне карточки."
    }
  },
}

const stepMessages = {
  "1": "Шаг 1 из 3. Покупатель находит объект. Видит фото, цену, описание и важные характеристики.",
  "2": "Шаг 2 из 3. Связывается через SUPERBAZA. Использует предусмотренную платформой связь, а не публичный номер.",
  "3": "Шаг 3 из 3. Ты получаешь обращение. Обсуждаешь сделку, сохраняя личный контакт вне карточки."
};


const contactProtection = document.querySelector(".contact-protection");
const contactProtectionSteps = document.querySelector(".contact-protection__steps");
const contactFlowSteps = document.querySelector(".contact-protection__flow-steps");
const contactProtectionIndicators = document.querySelector(".contact-protection__stage-foot-indicators");
const contactProtectionStatus = document.querySelector(".contact-protection__stage-status");

const setActiveStep = (step, { announce = false } = {}) => {
  const data = stepsData[step];
  if(!data) return;
  if(contactProtection.dataset.activeStep === step) return;
  contactProtection.dataset.activeStep = step;

  const contactProtectionHeaderStep = document.querySelector(".contact-protection__stage-head-step");
  const stageEyebrow = document.querySelector(".contact-protection__scene-eyebrow");
  const stageStep = document.querySelector(".contact-protection__scene-number");
  const stageTitle = document.querySelector(".contact-protection__scene-title");
  const stageBody = document.querySelector(".contact-protection__scene-body");

  contactProtectionHeaderStep.textContent = data.header;
  stageEyebrow.textContent = data.stage.eyebrow;
  stageStep.textContent = data.stage.step;
  stageTitle.textContent = data.stage.title;
  stageBody.textContent = data.stage.body;

  contactProtection.querySelectorAll("[data-step]").forEach(button => {
    if(button.dataset.step === step)
      button.setAttribute("aria-current", "step");
    else 
      button.removeAttribute("aria-current");
  });

  if(stepMessages[step] && announce) contactProtectionStatus.textContent = stepMessages[step];
}

contactProtectionSteps.addEventListener("click", (event) => {
  const target = event.target;
  if(!(target instanceof Element)) return;
  const button = target.closest("button[data-step]");
  if(!(button instanceof HTMLButtonElement) || !contactProtectionSteps.contains(button)) return;
  setActiveStep(button.dataset.step, { announce: true });
});
contactFlowSteps.addEventListener("click", (event) => {
  const target = event.target;
  if(!(target instanceof Element)) return;
  const button = target.closest("button[data-step]");
  if(!(button instanceof HTMLButtonElement) || !contactFlowSteps.contains(button)) return;
  setActiveStep(button.dataset.step, { announce: true });
});

contactProtectionIndicators.addEventListener("click", (event) => {
  const target = event.target;
  if((target instanceof HTMLButtonElement) && target.dataset.step)
    setActiveStep(target.dataset.step, { announce: true });
})

setActiveStep("1");

//---------- Object story ----------//

const objectStorySteps = document.querySelector(".object-story__steps");

const setObjectStoryStep = (step) => {
  if(!step) return;

  const objectStoryIndex = document.querySelector(".object-story__counter-index");
  objectStoryIndex.textContent = step;

  objectStorySteps.querySelectorAll("[data-step]").forEach(button => {
    if(button.dataset.step === step)
      button.setAttribute("aria-current", "step");
    else 
      button.removeAttribute("aria-current");
  });
}

objectStorySteps.addEventListener("click", (event) => {
  const target = event.target;
  if(!(target instanceof Element)) return;
  const button = target.closest("button[data-step]");
  if(!(button instanceof HTMLButtonElement) || !objectStorySteps.contains(button)) return;
  setObjectStoryStep(button.dataset.step);
})

//---------- Reels ----------//

const reelsGallery = document.querySelector(".reels-gallery");
const reels = reelsGallery ? reelsGallery.querySelectorAll(".reels-gallery__item") : [];
const reelsFixed = window.matchMedia("(min-width: 900px)");
let reelsRafId = 0;

const syncActiveReel = () => {
  if (!reelsGallery) return;
  if (reelsFixed.matches) {
    reels.forEach((reel) => {
      if (reel instanceof HTMLElement) reel.removeAttribute("inert");
    });
    return;
  }
  let active = 0, min = Infinity;
  const center = reelsGallery.scrollLeft + reelsGallery.clientWidth / 2;

  reels.forEach((reel, i) => {
    if(!(reel instanceof HTMLElement)) throw new Error("reel is not a html element");
    const d = Math.abs(reel.offsetLeft + reel.clientWidth / 2 - center);
    if(d < min) {
      min = d;
      active = i;
    }
  });
  reels.forEach((reel, i) => {
    if(!(reel instanceof HTMLElement)) throw new Error("reel is not a html element");
    reel.dataset.position = i === active ? "active" : i < active ? "left" : "right";
    reel.toggleAttribute("inert", i !== active);
  });
};

const onReelsScroll = () => {
  if (reelsRafId) return;
  reelsRafId = requestAnimationFrame(() => {
    reelsRafId = 0;
    syncActiveReel();
  });
};

if (reelsGallery) {
  reelsGallery.addEventListener("scroll", onReelsScroll, { passive: true });
}
reelsFixed.addEventListener("change", syncActiveReel);
syncActiveReel();

//---------- Interactive story ----------//

const interactiveStorySteps = document.querySelector(".interactive-story__steps");

const setInteractiveStoryStep = (step) => {
  if (!step || !interactiveStorySteps) return;

  const interactiveStoryIndex = document.querySelector(
    ".interactive-story__counter-index",
  );
  if (interactiveStoryIndex) interactiveStoryIndex.textContent = step;

  interactiveStorySteps.querySelectorAll("button[data-step]").forEach((button) => {
    if (button.dataset.step === step) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
};

if (interactiveStorySteps) {
  interactiveStorySteps.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest("button[data-step]");
    if (
      !(button instanceof HTMLButtonElement) ||
      !interactiveStorySteps.contains(button)
    )
      return;
    setInteractiveStoryStep(button.dataset.step);
  });
}

//---------- Listing preview ----------//

const currentListingImage = document.querySelector(".listing-preview__img--current");
const nextListingImage = document.querySelector(".listing-preview__img--next");
const listingScenes = document.querySelector(".listing-preview__scenes");
const listingLead = document.querySelector(".listing-preview__lead");
const listingCardDesc = document.querySelector(".listing-preview__card-desc");
const listingReducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const listingScenesData = {
  "interior": {
    img: "src/assets/images/apartment-interior.jpg",
    lead: "Хорошие фотографии, ясная цена и честное описание помогают человеку представить свою жизнь в новом месте. А твой личный контакт остаётся вне публичной карточки.",
    cardDesc: "Панорамные окна · светлая гостиная"
  },
  "architecture": {
    img: "src/assets/images/apartment.jpg",
    lead: "Описание квартиры.",
    cardDesc: "Панорамные окна · красивый фасад"
  },
  "house": {
    img: "src/assets/images/house.jpg",
    lead: "Описание дома.",
    cardDesc: "Своя крепость · русская мечта"
  }
}

let pendingListingScene = null;

const finishListingFade = () => {
  if(!pendingListingScene) return;
  const data = listingScenesData[pendingListingScene];
  pendingListingScene = null;
  if(!data) return;

  if(!(nextListingImage instanceof HTMLImageElement) || !(currentListingImage instanceof HTMLImageElement)) return;

  currentListingImage.src = data.img;
  nextListingImage.style.transition = "none";
  nextListingImage.classList.remove("listing-preview__img--visible");
  void nextListingImage.offsetWidth;
  nextListingImage.style.transition = "";
};

nextListingImage.addEventListener("transitionend", (event) => {
  if(event.propertyName !== "opacity") return;
  finishListingFade();
});

const updateListing = (scene) => {
  const data = listingScenesData[scene];
  if(!data) return;

  if(!(nextListingImage instanceof HTMLImageElement) || !(currentListingImage instanceof HTMLImageElement)) return;

  listingLead.textContent = data.lead;
  listingCardDesc.textContent = data.cardDesc;

  if(listingReducedMotionQuery.matches) {
    pendingListingScene = null;
    nextListingImage.classList.remove("listing-preview__img--visible");
    currentListingImage.src = data.img;
    return;
  }

  if(nextListingImage.classList.contains("listing-preview__img--visible")) finishListingFade();

  pendingListingScene = scene;
  nextListingImage.src = data.img;
  void nextListingImage.offsetWidth;
  nextListingImage.classList.add("listing-preview__img--visible");
}

listingScenes.addEventListener("click", e => {
  const target = e.target;
  if(!(target instanceof Element)) throw new Error("target is not an HTMLElement");
  const pressedTab = target.closest(".listing-preview__scenes > button[data-scene]");
  if(!pressedTab || !(pressedTab instanceof HTMLButtonElement)) return;

  const activeTab = listingScenes.querySelector("button[aria-selected='true']");
  const tabPanel = document.querySelector("#listing-preview-tabpanel");
  activeTab?.setAttribute("aria-selected", "false");
  activeTab?.setAttribute("tabindex", -1);
  pressedTab.setAttribute("aria-selected", "true");
  pressedTab.setAttribute("tabindex", 0);
  tabPanel.setAttribute("aria-labelledby", pressedTab.id);

  updateListing(pressedTab.dataset.scene);
})

//---------- Listing preview tabs keyboard ----------//

const listingPreviewTabs = Array.from(listingScenes.querySelectorAll('[role="tab"]'));
const listingPreviewHorizontalQuery = window.matchMedia("(min-width: 465px)");

const syncListingPreviewOrientation = () => {
  listingScenes.setAttribute(
    "aria-orientation",
    listingPreviewHorizontalQuery.matches ? "horizontal" : "vertical"
  );
};

syncListingPreviewOrientation();
listingPreviewHorizontalQuery.addEventListener("change", syncListingPreviewOrientation);

listingScenes.addEventListener("keydown", e => {
  const target = e.target;
  if(!(target instanceof Element)) return;

  const currentTab = target.closest('[role="tab"]');
  if(!(currentTab instanceof HTMLButtonElement)) return;

  const currentIndex = listingPreviewTabs.indexOf(currentTab);
  if(currentIndex === -1) return;

  const isVertical = !listingPreviewHorizontalQuery.matches;
  let nextIndex = null;

  switch (e.key) {
    case "ArrowRight":
      if(!isVertical) nextIndex = (currentIndex + 1) % listingPreviewTabs.length;
      break;
    case "ArrowLeft":
      if(!isVertical) nextIndex = (currentIndex - 1 + listingPreviewTabs.length) % listingPreviewTabs.length;
      break;
    case "ArrowDown":
      if(isVertical) nextIndex = (currentIndex + 1) % listingPreviewTabs.length;
      break;
    case "ArrowUp":
      if(isVertical) nextIndex = (currentIndex - 1 + listingPreviewTabs.length) % listingPreviewTabs.length;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = listingPreviewTabs.length - 1;
      break;
    default:
      return;
  }

  if(nextIndex === null) return;
  e.preventDefault();

  const nextTab = listingPreviewTabs[nextIndex];
  nextTab.focus();
  if(nextTab.getAttribute("aria-selected") !== "true") nextTab.click();
});

//---------- Publish ----------//

const publishData = {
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
}

const publishForm = document.querySelector(".publish__form");
const publishPreviewImg = document.querySelector(".publish__preview-img");
const publishPreviewTitle = document.querySelector(".publish__summary-title");
const publishPreviewLocation = document.querySelector(".publish__preview-location");
const publishPreviewPrice = document.querySelector(".publish__summary-price");

const syncPublishPreview = (img, title, location, price) => {
  if(!publishPreviewImg || !publishPreviewTitle || !publishPreviewLocation || !publishPreviewPrice) throw new Error("One of the publish preview card elements is null");
  if(img) publishPreviewImg.src = img;
  if(title) publishPreviewTitle.textContent = title;
  if(location) publishPreviewLocation.textContent = `${location} · Карточка объявления`;
  if(price) publishPreviewPrice.textContent = `${price} ₽`;
}

const lastPublishValues = {
  location: "",
  price: "",
}

publishForm.addEventListener("input", e => {
  const input = e.target;
  if(!(input instanceof HTMLInputElement)) throw new Error("input is not an HTMLInputElement");

  if(input.type === "radio") {
    syncPublishPreview(publishData[input.value].img, publishData[input.value].title, null, null);
    return;
  }  
  if (input.id === "publish-city") {
    if(new RegExp("^(?:[а-яА-ЯЁё]{0,30}|)$").test(input.value)) {
      lastPublishValues.location = input.value;
      syncPublishPreview(null, null, input.value, null);
    } else input.value = lastPublishValues.location;
    return;
  }  
  if (input.id === "publish-price") {
    console.log(input.value)
    if(new RegExp("^(?:[1-9]\\d{0,11}|)$").test(input.value)) {
      lastPublishValues.price = input.value;
      syncPublishPreview(null, null, null, input.value);
    } else {
      console.log(lastPublishValues.price);
      input.value = lastPublishValues.price;
    }
    return;
  } 
});

//---------- Dashboard ----------//

const dashboardWorkspace = document.querySelector(".dashboard__workspace");
const dashboardTabs = Array.from(dashboardWorkspace.querySelectorAll('.dashboard__tabs [role="tab"]'));
const dashboardPanels = Array.from(dashboardWorkspace.querySelectorAll('.dashboard__panel[role="tabpanel"]'));
const dashboardTabDot = dashboardWorkspace.querySelector(".dashboard__tab-dot");
const dashboardInbox = dashboardWorkspace.querySelector(".dashboard__inbox");

const selectDashboardTab = (tab) => {
  if(!(tab instanceof HTMLButtonElement) || !dashboardTabs.includes(tab)) return;

  const panelId = tab.getAttribute("aria-controls");

  dashboardTabs.forEach(item => {
    const isSelected = item === tab;
    item.setAttribute("aria-selected", String(isSelected));
    item.setAttribute("tabindex", isSelected ? "0" : "-1");
    item.classList.toggle("dashboard__tab--active", isSelected);
  });

  dashboardPanels.forEach(panel => {
    const isActive = panel.id === panelId;
    panel.classList.toggle("dashboard__panel--active", isActive);
  });

  if(panelId === "dashboard-panel-requests") {
    if(dashboardInbox instanceof HTMLElement) dashboardInbox.style.display = "none";
    dashboardTabDot?.classList.remove("dashboard__tab-dot--active");
  }
};

dashboardWorkspace.addEventListener("click", e => {
  const target = e.target;
  if(!(target instanceof Element)) return;

  const tab = target.closest('.dashboard__tabs [role="tab"]');
  if(!(tab instanceof HTMLButtonElement)) return;
  if(tab.getAttribute("aria-selected") === "true") return;

  selectDashboardTab(tab);
});

dashboardWorkspace.addEventListener("keydown", e => {
  const target = e.target;
  if(!(target instanceof Element)) return;

  const currentTab = target.closest('.dashboard__tabs [role="tab"]');
  if(!(currentTab instanceof HTMLButtonElement)) return;

  const currentIndex = dashboardTabs.indexOf(currentTab);
  if(currentIndex === -1) return;

  let nextIndex = null;

  switch(e.key) {
    case "ArrowRight":
      nextIndex = (currentIndex + 1) % dashboardTabs.length;
      break;
    case "ArrowLeft":
      nextIndex = (currentIndex - 1 + dashboardTabs.length) % dashboardTabs.length;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = dashboardTabs.length - 1;
      break;
    default:
      return;
  }

  e.preventDefault();

  const nextTab = dashboardTabs[nextIndex];
  nextTab.focus();
  if(nextTab.getAttribute("aria-selected") !== "true") selectDashboardTab(nextTab);
});
