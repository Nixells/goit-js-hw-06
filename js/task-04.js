const counterRef = document.querySelector("#counter");

const addBtnEl = counterRef.querySelector('[data-action="increment"]');

const decrementBtnEl = counterRef.querySelector('[data-action="decrement"]');

const values = counterRef.querySelector("#value");

let total = 0;

addBtnEl.addEventListener("click", () => {
  total += 1;
  values.textContent = total;
});

decrementBtnEl.addEventListener("click", () => {
  total -= 1;
  values.textContent = total;
});

// COMPLETE
