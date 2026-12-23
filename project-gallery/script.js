const gallery = document.querySelector(".gallery");
const grid = document.querySelector("#grid");
const list = document.querySelector("#list");

function switchView(showList) {
  gallery.classList.toggle("list", showList);
  grid.setAttribute("aria-pressed", String(!showList));
  list.setAttribute("aria-pressed", String(showList));
}

grid.addEventListener("click", () => switchView(false));
list.addEventListener("click", () => switchView(true));
