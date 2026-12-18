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

// //---------- Reels ----------//

const reelsGallery = document.querySelector(".reels-gallery");
const reels = document.querySelectorAll(".reels-gallery__item");

const syncActiveReel = () => {
  let active = 0, min = Infinity;
  let center = reelsGallery.scrollLeft + reelsGallery.clientWidth / 2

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

reelsGallery.addEventListener("scroll", syncActiveReel, { passive: true });
syncActiveReel();

// const gallery = document.querySelector(".reels-gallery");
// const reels = gallery.querySelectorAll(".reels-gallery__item");

// const setGalleryIndex = (index) => {
//   if(!gallery || !(gallery instanceof HTMLOListElement)) return;
//   const reelsQuantity = reels.length - 1;
//   if(index > reelsQuantity) index = reelsQuantity;
//   else if(index < 0) index = 0;
//   gallery.dataset.activeIndex = index;
  
//   if(reels.length === 0) return;
//   reels.forEach(reel => {
//     if(!(reel instanceof HTMLElement)) throw new Error("reel is not an HTMLElement");
//     if(reel.dataset.index < index)reel.dataset.position = "left";
//     else if(reel.dataset.index > index)reel.dataset.position = "right";
//     else reel.dataset.position = "active";
//   });
// }

// gallery.addEventListener("click", (e) => {
//   const target =  e.target;
//   const activeIndex = Number(gallery.dataset.activeIndex);
//   if(!(target instanceof HTMLButtonElement)) return;
//   if(target.hasAttribute("data-gallery-prev")) setGalleryIndex(activeIndex - 1);
//   else if(target.hasAttribute("data-gallery-next")) setGalleryIndex(activeIndex + 1);
//   else throw new Error("The button does not have data-gallery attributes");
// })