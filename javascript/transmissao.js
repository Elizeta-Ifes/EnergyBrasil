// Os erros 101 e 150 indicam que o canal só permite assistir no YouTube.
function verificarPermissao(evento) {
  if (evento.data !== 101 && evento.data !== 150) return;

  const camera = evento.target.getIframe();
  const youtube = camera.nextElementSibling;
  const video = new URL(youtube.href).searchParams.get("v");
  camera.hidden = true;
  youtube.classList.replace("link-externo", "previa");
  youtube.style.setProperty("--imagem", `url("https://i.ytimg.com/vi/${video}/maxresdefault.jpg")`);
  youtube.querySelector("span").classList.add("btn");
}

// Carrega a API apenas se o visitante se aproximar da transmissão.
const observador = new IntersectionObserver(([entrada]) => {
  if (!entrada.isIntersecting) return;
  observador.disconnect();
  window.onYouTubeIframeAPIReady = () => {
    for (const camera of document.querySelectorAll(".transmissao .camera")) {
      new YT.Player(camera, { events: { onError: verificarPermissao } });
    }
  };
  const api = document.createElement("script");
  api.src = "https://www.youtube.com/iframe_api";
  document.head.append(api);
}, { rootMargin: "400px" });

observador.observe(document.querySelector(".transmissao"));
