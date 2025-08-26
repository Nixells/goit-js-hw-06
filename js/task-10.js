const refs = {
  createBtn: document.querySelector("[data-create]"),
  destroyBtn: document.querySelector("[data-destroy]"),
  clearBtn: document.querySelector("[data-clear]"),
  box: document.querySelector("#boxes"),
  input: document.querySelector("input"),
};

let width = 30;

refs.createBtn.addEventListener("click", createDiv);
refs.destroyBtn.addEventListener("click", destroy);
refs.clearBtn.addEventListener("click", clear);

function createDiv(amount) {
  amount = refs.input.value;

  for (let i = 0; i < amount; i += 1) {
    const color = getRandomHexColor();
    const create = document.createElement("div");

    create.style.width = `${width}px`;
    create.style.height = `${width}px`;
    create.style.backgroundColor = color;

    refs.box.append(create);
    console.log(create);

    width += 10;
  }
}

function destroy() {
  const el = refs.box.querySelector("div");
  el.remove();
}

function clear() {
  refs.box.innerHTML = "";
  width = 30;
}

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

// COMPLETE VERY HARD
