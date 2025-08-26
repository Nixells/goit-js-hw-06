const totalSummElInList = document.querySelector("#categories");
const titleWithList = totalSummElInList.querySelectorAll(".item");

console.log(`Number of categories: ${titleWithList.length}`);

titleWithList.forEach((title) => {
  const categories = title.querySelector("h2").textContent;
  const totalEl = title.querySelectorAll("li").length;
  console.log(`Categories: ${categories}`);
  console.log(`Elements: ${totalEl}`);
});

// COMPLETE
