const CACHE = "joy-energy-v1";
const VALIDADE = 60 * 60 * 1000; // Uma hora, inclusive para as tarifas.

// Evita que o navegador baixe a página em paralelo enquanto o worker inicia.
self.addEventListener("install", evento => {
  if (evento.addRoutes) {
    evento.addRoutes({ condition: { requestMode: "navigate" }, source: "fetch-event" });
  }
});

self.addEventListener("activate", evento => {
  evento.waitUntil(self.clients.claim());
});

function recursoLocal(url) {
  if (!url.href.startsWith(self.registration.scope)) return false;
  return url.pathname.endsWith("/") || /\.(html|css|js|woff2|png|jpg|webp|svg)$/i.test(url.pathname);
}

async function buscar(requisicao) {
  const chave = new URL(requisicao.url);
  chave.pathname = chave.pathname.replace(/\/index\.html$/, "/");

  let cache, copia;
  try {
    cache = await caches.open(CACHE);
    copia = await cache.match(chave.href);
  } catch {
    return fetch(requisicao);
  }
  if (copia) {
    const data = Date.parse(copia.headers.get("Date"));
    if (Date.now() - data < VALIDADE) return copia;
  }

  let resposta;
  try {
    resposta = await fetch(requisicao);
  } catch (erro) {
    if (copia) return copia;
    throw erro;
  }

  if (resposta.status >= 500 && copia) return copia;
  const permiteCache = !/no-store/i.test(resposta.headers.get("Cache-Control"));
  try {
    if (resposta.status === 200 && !resposta.redirected && permiteCache) {
      await cache.put(chave.href, resposta.clone());
    } else if (copia) {
      await cache.delete(chave.href);
    }
  } catch (erro) {
    console.warn("Não foi possível atualizar o cache local.", erro);
  }
  return resposta;
}

self.addEventListener("fetch", evento => {
  const requisicao = evento.request;
  if (requisicao.method === "GET" && !requisicao.headers.has("Range") &&
      recursoLocal(new URL(requisicao.url))) {
    evento.respondWith(buscar(requisicao));
  }
});

// Aproveita o cache HTTP dos arquivos já carregados na primeira visita.
self.addEventListener("message", evento => {
  if (!Array.isArray(evento.data)) return;
  const recursos = [...new Set(evento.data)].map(endereco => new URL(endereco)).filter(recursoLocal);
  const tarefas = recursos.map(url => buscar(new Request(url, { cache: "force-cache" })));
  evento.waitUntil(Promise.allSettled(tarefas));
});
