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
});
