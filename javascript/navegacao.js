// Ao abrir arquivos locais, o navegador precisa do nome do arquivo.
if (location.protocol === "https:" || location.protocol === "http:") {
  function removerIndex(url) {
    url.pathname = url.pathname.replace(/\/index\.html$/, "/");
    return url.href;
  }

  if (location.pathname.endsWith("/index.html")) {
    history.replaceState(history.state, "", removerIndex(new URL(location.href)));
  }
  for (const link of document.querySelectorAll('a[href*="index.html"], link[rel="alternate"]')) {
    const url = new URL(link.href);
    if (url.origin === location.origin) link.href = removerIndex(url);
  }
}

const menu = document.querySelector("#menu");
const botaoMenu = document.querySelector(".navbar-toggler");
const versaoMobile = document.querySelector('link[rel="alternate"][media]');
const telaMobile = window.matchMedia("(max-width: 767.98px)");
const atalhos = Array.from(document.querySelectorAll(".atalhos [data-secao]"));

// Os atalhos mantêm os destinos originais mesmo na página única.
const linksInicio = Array.from(document.querySelectorAll("header a, .botao-localizacao"))
  .map(link => ({ link, atalho: atalhos.find(item => item.href === link.href) }))
  .filter(item => item.atalho);

function ajustarPagina() {
  if (telaMobile.matches && versaoMobile) {
    window.location.replace(versaoMobile.href);
  } else if (!telaMobile.matches && window.location.hash) {
    const pagina = atalhos.find(link => link.dataset.secao === window.location.hash.slice(1));
    if (pagina) window.location.replace(pagina.href);
  }
}

function ajustarNavegacao() {
  for (const { link, atalho } of linksInicio) {
    link.href = telaMobile.matches ? "#" + atalho.dataset.secao : atalho.href;
  }
  ajustarPagina();
}

function fecharMenu() {
  if (menu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
}

ajustarNavegacao();
telaMobile.addEventListener("change", ajustarNavegacao);
window.addEventListener("hashchange", ajustarPagina);

document.addEventListener("click", evento => {
  if (!botaoMenu.contains(evento.target)) fecharMenu();
});
document.addEventListener("focusin", evento => {
  if (!menu.contains(evento.target) && evento.target !== botaoMenu) fecharMenu();
});
document.addEventListener("keydown", evento => {
  if (evento.key === "Escape" && menu.classList.contains("show")) {
    fecharMenu();
    botaoMenu.focus();
  }
});
