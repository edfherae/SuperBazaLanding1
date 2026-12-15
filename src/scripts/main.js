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
      step: "1",
      title: "Видно всё важное.",
      body: "Кроме личного номера."
    }
  },
  "2": {
    header: "02 — 03",
    stage: {
      eyebrow: "02 / СВЯЗЬ ЧЕРЕЗ SUPERBAZA",
      step: "2",
      title: "Связывается через SUPERBAZA",
      body: "Использует предусмотренную платформой связь, а не публичный номер."
    }
  },
  "3": {
    header: "03 — 03",
    stage: {
      eyebrow: "03 / ПОЛУЧЕНИЕ ОБРАЩЕНИЯ",
      step: "3",
      title: "Ты получаешь обращение",
      body: "Обсуждаешь сделку, сохраняя личный контакт вне карточки."
    }
  },
}

const contactProtection = document.querySelector(".contact-protection");
const contactProtectionCards = document.querySelector(".contact-protection__steps-cards");
const contactFlowSteps = document.querySelector(".contact-flow__steps");
const contactProtectionIndicators = document.querySelector(".contact-protection__steps-visual-footer-indicators");

const setActiveStep = (step) => {
  const data = stepsData[step];
  if(!data) return;
  
  contactProtection.dataset.activeStep = step;

  const contactProtectionHeaderStep = document.querySelector(".contact-protection__steps-visual-header-step");
  const stageEyebrow = document.querySelector(".contact-protection__steps-visual-stage-eyebrow");
  const stageStep = document.querySelector(".contact-protection__steps-visual-stage-number");
  const stageTitle = document.querySelector(".contact-protection__steps-visual-stage-title");
  const stageBody = document.querySelector(".contact-protection__steps-visual-stage-body");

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

contactProtectionCards.addEventListener("click", (event) => {
  const target = event.target;
  if(!(target instanceof Element)) return;
  const button = target.closest("button[data-step]");
  if(!(button instanceof HTMLButtonElement) || !contactProtectionCards.contains(button)) return;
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