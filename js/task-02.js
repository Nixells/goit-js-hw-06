const ingredients = [
  "Potatoes",
  "Mushrooms",
  "Garlic",
  "Tomatos",
  "Herbs",
  "Condiments",
];

const ingredientsListRef = document.querySelector("#ingredients");

ingredients.forEach((ingredient) => {
  const ingredientsListEl = document.createElement("li");

  ingredientsListEl.classList.add("item");

  ingredientsListEl.textContent = ingredient;

  ingredientsListRef.append(ingredientsListEl);
});

//COMPLETE
