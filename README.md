# Joy Energy

Site estático dos pontos de recarga da Joy Energy. O site é servido diretamente da raiz do repositório, sem instalação de dependências ou compilação.

## Estrutura

| Página | Entrada | Conteúdo |
| --- | --- | --- |
| Início | `index.html` | Apresentação do eletroposto e atalhos com ícones para as páginas internas |
| Sobre | `sobre/index.html` | Apresentação da Joy Energy |
| Preços | `precos/index.html` | Tarifas por faixa de horário e potência de recarga |
| Localização | `localizacao/index.html` | Mapa do Eletroposto Joy Energy em Serra e rota pelo Google Maps |
| Ao vivo | `ao-vivo/index.html` | Câmera 24h das vagas de recarga e acesso direto à transmissão no YouTube |
| App | `app/index.html` | Instalação do Joy Energy + no Android, primeiro acesso e primeira recarga, com imagens e QR Code da Play Store |
| Regras | `regras/index.html` | Uso dos cones e ordem das filas de recarga em tópicos expansíveis |
| Dúvidas | `duvidas/index.html` | Perguntas e respostas expansíveis |

As páginas usam o Bootstrap, o estilo geral e a navegação disponíveis na raiz. Arquivos específicos de cada página ficam nas respectivas pastas. Regras e Dúvidas compartilham o estilo dos tópicos expansíveis em `css/detalhes.css`.

Em telas com menos de 768 px, a página inicial reúne localização, preços, transmissão, serviços, tutorial do app, regras e dúvidas em uma única rolagem. Links para as páginas internas abrem a seção correspondente. A partir de 768 px, o site usa as páginas individuais.

## Personalizar as páginas

Edite o conteúdo no `index.html` da página desejada e os estilos específicos no CSS da mesma pasta. As cores, a tipografia, os botões e o cabeçalho ficam em `css/site.css`. A composição da capa e dos atalhos fica em `css/inicio.css`.

A capa usa `midia/recarga.webp` e os recortes `midia/curva-joy.svg` e `midia/curva-joy-mobile.svg`. O [logotipo](https://joyenergy.com.br/wp-content/uploads/2025/02/NOVA-JOY-ENERGY-1.png) e o [ícone](https://joyenergy.com.br/wp-content/uploads/2025/02/cropped-Favicon_Joy-192x192.png) vieram do site da Joy Energy. As fontes Sora e Archivo e suas licenças estão em `midia/fontes/`.

Ao alterar tarifas, serviços, endereço, transmissão, tutorial do app, regras ou dúvidas, atualize também a seção correspondente no `index.html` da raiz para manter as duas versões em dia.

Ao trocar a transmissão, use o mesmo ID no iframe e no link direto do YouTube. Mantenha `enablejsapi=1` no endereço incorporado. Quando o canal bloqueia a reprodução no site, `javascript/transmissao.js` exibe uma prévia com o link para assistir no YouTube.

## Executar localmente

Na raiz do repositório, execute `python3 -m http.server 8000 --bind 127.0.0.1` e abra <http://localhost:8000>.

## Publicar no GitHub Pages

Envie as alterações para a branch `main`. No repositório do GitHub, abra **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**, escolha **main** e **/(root)** e salve. Após a publicação, o endereço do site aparece nessa mesma tela.
