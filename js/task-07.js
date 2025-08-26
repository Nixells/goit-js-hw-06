const refs = {
  sizeControl: document.querySelector("#font-size-control"),
  text: document.querySelector("#text"),
};

refs.sizeControl.addEventListener("input", sizeSet);

function sizeSet(event) {
  refs.text.style.fontSize = event.currentTarget.value + "px";
}

// COMPLETE
