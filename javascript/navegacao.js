const menu = document.querySelector("#menu");
const versaoMobile = document.querySelector('link[rel="alternate"][media]');
const telaMobile = window.matchMedia("(max-width: 767.98px)");

function ajustarPagina() {
  if (telaMobile.matches && versaoMobile) {
    window.location.replace(versaoMobile.href);
  } else if (!telaMobile.matches && window.location.hash) {
    const pagina = Array.from(document.querySelectorAll(".atalhos [data-secao]"))
      .find(link => link.dataset.secao === window.location.hash.slice(1));
    if (pagina) window.location.replace(pagina.href);
  }
}

ajustarPagina();
telaMobile.addEventListener("change", ajustarPagina);
window.addEventListener("hashchange", ajustarPagina);

menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a") && menu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
});
