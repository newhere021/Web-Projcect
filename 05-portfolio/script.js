const menu = document.querySelector("#menu");
const navigation = document.querySelector("#nav");

function showMenu(open) {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}

menu.addEventListener("click", () => showMenu(!navigation.classList.contains("open")));
navigation.addEventListener("click", () => showMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});

// Offer the same public link even when the browser blocks clipboard access.
document.querySelector("#copy").addEventListener("click", async function () {
  const link = document.querySelector("#profile").href;
  const message = document.querySelector("#status");
  try {
    await navigator.clipboard.writeText(link);
    message.textContent = "LinkedIn profile link copied!";
  } catch {
    message.textContent = "Copy this link: " + link;
  }
});
