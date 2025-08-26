const refs = {
  nameOutput: document.querySelector("#name-output"),
  input: document.querySelector("#name-input"),
};

refs.input.addEventListener("input", onOutputName);

function onOutputName(event) {
  if (event.currentTarget.value === "") {
    refs.nameOutput.textContent = "Anonymous";
    return;
  }
  refs.nameOutput.textContent = event.currentTarget.value;
}

// COMPLETE
