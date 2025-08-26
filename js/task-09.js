const refs = {
  onWidgetBtn: document.querySelector(".change-color"),
  colorValue: document.querySelector(".color"),
};

refs.onWidgetBtn.addEventListener("click", bcg);

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

function bcg() {
  const color = getRandomHexColor();
  document.body.style.backgroundColor = color;
  refs.colorValue.textContent = color;
}

// COMPLETE
