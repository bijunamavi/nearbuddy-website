const journeyFigure = document.querySelector(".journey-figure");
const journeyControls = journeyFigure.querySelector(".journey-controls");
const journeyButtons = journeyControls.querySelectorAll("button");
const journeyCaption = journeyFigure.querySelector("figcaption");
const stepCaptions = ["Nearby discovery", "Mutual match", "Private chat"];

journeyButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    journeyFigure.dataset.step = String(index);
    journeyButtons.forEach((item, position) => {
      item.setAttribute("aria-pressed", String(position === index));
    });
    journeyCaption.textContent = "Illustration · " + stepCaptions[index];
  });
});
journeyControls.hidden = false;

const sculpture = document.querySelector(".stage-art");
const pointerMotion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

if (sculpture) {
  const resetSculpture = () => {
    sculpture.style.removeProperty("--art-x");
    sculpture.style.removeProperty("--art-y");
  };
  sculpture.addEventListener("pointermove", (event) => {
    if (!pointerMotion.matches || event.pointerType !== "mouse") return;
    const bounds = sculpture.getBoundingClientRect();
    sculpture.style.setProperty("--art-x", ((event.clientX - bounds.left) / bounds.width - .5) * 16 + "px");
    sculpture.style.setProperty("--art-y", ((event.clientY - bounds.top) / bounds.height - .5) * 16 + "px");
  }, { passive: true });
  sculpture.addEventListener("pointerleave", resetSculpture);
  pointerMotion.addEventListener("change", resetSculpture);
}
