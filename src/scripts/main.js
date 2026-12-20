const burger = document.querySelector(".site-header__burger");
const header = document.querySelector(".site-header");

const handleScroll = () =>
  header.classList.toggle("site-header--scrolled", window.scrollY > 0);
window.addEventListener("scroll", handleScroll);

const isMenuOpen = () => header.classList.contains("is-menu-open");
const setMenu = (open) => {
  header.classList.toggle("is-menu-open", open);
  document.body.classList.toggle("no-scroll", open);
};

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

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isMenuOpen()) setMenu(false);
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

const contactProtection = document.querySelector(".contact-protection");
const contactProtectionSteps = document.querySelector(".contact-protection__steps");
const contactFlowSteps = document.querySelector(".contact-protection__flow-steps");
const contactProtectionIndicators = document.querySelector(".contact-protection__stage-foot-indicators");

const setActiveStep = (step) => {
  const data = stepsData[step];
  if(!data) return;
  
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
}

contactProtectionSteps.addEventListener("click", (event) => {
  const target = event.target;
  if(!(target instanceof Element)) return;
  const button = target.closest("button[data-step]");
  if(!(button instanceof HTMLButtonElement) || !contactProtectionSteps.contains(button)) return;
  setActiveStep(button.dataset.step);
});
contactFlowSteps.addEventListener("click", (event) => {
  const target = event.target;
  if(!(target instanceof Element)) return;
  const button = target.closest("button[data-step]");
  if(!(button instanceof HTMLButtonElement) || !contactFlowSteps.contains(button)) return;
  setActiveStep(button.dataset.step);
});

contactProtectionIndicators.addEventListener("click", (event) => {
  const target = event.target;
  if((target instanceof HTMLButtonElement) && target.dataset.progressStep)
    setActiveStep(target.dataset.progressStep);
})

setActiveStep(contactProtection.dataset.activeStep);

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

const listingScenesData = {
  "interior": {
    img: "src/assets/placeholders/card-example-image.jpg",
    lead: "Хорошие фотографии, ясная цена и честное описание помогают человеку представить свою жизнь в новом месте. А твой личный контакт остаётся вне публичной карточки.",
    cardDesc: "Панорамные окна · светлая гостиная"
  },
  "architecture": {
    img: "src/assets/placeholders/hero-house.jpg",
    lead: "Описание квартиры.",
    cardDesc: "Панорамные окна · красивый фасад"
  },
  "house": {
    img: "src/assets/placeholders/category-house.jpg",
    lead: "Описание дома.",
    cardDesc: "Своя крепость · русская мечта"
  }
}

// Исправить поведение при быстром переключении сцен
const updateListing = (scene) => {
  if(!scene) return;
  if(!(nextListingImage instanceof HTMLImageElement) || !(currentListingImage instanceof HTMLImageElement)) return;
  nextListingImage.src = listingScenesData[scene].img;

  nextListingImage.classList.toggle("listing-preview__img--visible", true);
  

  listingLead.textContent = listingScenesData[scene].lead;
  listingCardDesc.textContent = listingScenesData[scene].cardDesc;

  nextListingImage.addEventListener("transitionend", () => {
    currentListingImage.src = listingScenesData[scene].img;
    nextListingImage.style.transition = "none";
    nextListingImage.classList.toggle("listing-preview__img--visible", false);
    nextListingImage.style.transition = "";
  }, { once: true });
}

listingScenes.addEventListener("click", e => {
  const target = e.target;
  if(!(target instanceof Element)) throw new Error("target is not an HTMLElement");
  const button = target.closest(".listing-preview__scenes > button[data-scene]");
  if(!button || !(button instanceof HTMLButtonElement)) return;
  listingScenes.querySelector("button[aria-selected='true']")?.setAttribute("aria-selected", "false");
  button.setAttribute("aria-selected", "true");
  updateListing(button.dataset.scene);
})