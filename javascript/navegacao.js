const menu = document.querySelector("#menu");
menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a") && menu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
});
