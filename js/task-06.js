const refs = {
  input: document.querySelector("#validation-input"),
};

const length = Number(refs.input.dataset.length);

refs.input.addEventListener("blur", validatorInputLength);

function validatorInputLength(event) {
  if (event.currentTarget.value.length === length) {
    refs.input.classList.add("valid");
    refs.input.classList.remove("invalid");
    return;
  } else {
    refs.input.classList.remove("valid");
    refs.input.classList.add("invalid");
    return;
  }
}

// COMPLETE
