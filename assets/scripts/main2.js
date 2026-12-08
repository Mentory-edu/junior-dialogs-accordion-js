const doc = document.documentElement;

function modalController(event) {
  const target = event.target;
  const modalId = target.getAttribute("data-modal-open");

  if (modalId) {
    const modalWindow = document.querySelector(`#${modalId}`);

    modalWindow.setAttribute("aria-hidden", false);
    modalWindow.removeAttribute("inert");
  }

  const isModalClose = target.hasAttribute("data-modal-close");
  if (isModalClose) {
    const parent = target.closest(".modal");

    parent.setAttribute("aria-hidden", true);
    parent.setAttribute("inert", "");
  }
}

doc.addEventListener("click", function (event) {
  modalController(event); 
  accordionController(event);

}); 
function accordionController(event) {
  const accordion = event.target.closest(".accordion") 
  if (accordion) {
    const trigger = event.target.closest("[data-accordion-trigger]")
    if (trigger) {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const isSingle = accordion.getAttribute("data-accordion-mode") === "single";
      const item = trigger.closest(".accordion__item");
      const panelid = trigger.getAttribute("aria-controls");
      const panel = item.querySelector(`#${panelid}`);
      
      if(isSingle){
        const accordionItems = accordion.querySelectorAll(".accordion__item");
        console.log(accordionItems);
        accordionItems.forEach((item) => {
          const trigger = item.querySelector("*[data-accordion-trigger]");
          const panel = item.querySelector(".accordion__content");
          trigger.setAttribute("aria-expanded", false);
          panel.setAttribute("aria-hidden", true);
          panel.setAttribute("inert", "");
          item.classList.remove("accordion__item--active");
      });
      }
      trigger.setAttribute("aria-expanded", !isExpanded);
      panel.setAttribute("aria-hidden", isExpanded);
      if(isExpanded){
        item.classList.remove("accordion__item--active");
        panel.setAttribute("inert", "");
          

      } else {
        item.classList.add("accordion__item--active");
        panel.removeAttribute("inert");
              }
    }
  }
}


