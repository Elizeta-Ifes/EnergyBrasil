// Aplica a preferência antes de o navegador pintar a página.
(() => {
  const sistema = window.matchMedia("(prefers-color-scheme: dark)");
  const corNavegador = document.querySelector('meta[name="theme-color"]');
  const chave = "joy-energy-tema";
  let preferencia;
  let botao;

  function aplicarTema() {
    const escuro = preferencia ? preferencia === "dark" : sistema.matches;
    document.documentElement.dataset.bsTheme = escuro ? "dark" : "light";
    corNavegador.content = escuro ? "#0d1426" : "#020868";
    if (botao) {
      botao.title = escuro ? "Ativar modo claro" : "Ativar modo escuro";
      botao.setAttribute("aria-label", botao.title);
    }
  }

  function restaurarTema() {
    try {
      preferencia = sessionStorage.getItem(chave);
    } catch {
      // O tema também funciona com o armazenamento bloqueado.
    }
    aplicarTema();
  }

  try {
    // Uma aba aberta com window.opener pode herdar uma cópia da sessão.
    const navegacao = performance.getEntriesByType("navigation")[0];
    if (window.opener && history.length === 1 && navegacao?.type === "navigate") {
      sessionStorage.removeItem(chave);
    }
    localStorage.removeItem(chave);
  } catch {
    // O navegador pode bloquear o acesso ao armazenamento.
  }

  restaurarTema();
  sistema.addEventListener("change", aplicarTema);
  window.addEventListener("pageshow", evento => {
    if (evento.persisted) restaurarTema();
  });

  document.addEventListener("DOMContentLoaded", () => {
    botao = document.querySelector(".alternar-tema");
    aplicarTema();
    botao.addEventListener("click", () => {
      preferencia = document.documentElement.dataset.bsTheme === "dark" ? "light" : "dark";
      aplicarTema();
      try {
        sessionStorage.setItem(chave, preferencia);
      } catch {
        // A escolha vale apenas para esta página.
      }
    });
  });
})();
