# História de Cantores

Projeto de páginas biográficas sobre grandes nomes da música brasileira,
com pesquisa em fontes citadas, discografia verificada e vídeos oficiais testados.

**Capítulos publicados** (página principal:
[thiagoogestor.github.io/historiadecantores](https://thiagoogestor.github.io/historiadecantores/)):

- [Vinicius de Moraes](https://thiagoogestor.github.io/historiadecantores/vinicius-de-moraes.html) — 55 álbuns/projetos + 17 obras literárias e teatrais
- [Chico Buarque](https://thiagoogestor.github.io/historiadecantores/chico-buarque.html) — 47 álbuns, 44 com faixas completas
- [Caetano Veloso](https://thiagoogestor.github.io/historiadecantores/caetano-veloso.html) — 57 álbuns e projetos
- [Toquinho](https://thiagoogestor.github.io/historiadecantores/toquinho.html) — 86 álbuns e projetos

Cada capítulo traz biografia por década, discografia verificada com faixas
completas ou de destaque, vídeos oficiais testados, prêmios e fontes.

## Estrutura (pensada para crescer)

Os **dados** de cada artista ficam separados da **apresentação**, para que
novos cantores entrem sem reescrever layout nem lógica:

```
index.html              → página principal (grade de cantores + sobre o projeto)
<slug>.html             → página de cada cantor (estrutura e SEO/meta)
assets/style.css        → estilos compartilhados (preto, branco e verde militar)
assets/app.js           → renderização a partir dos dados (window.ARTISTA)
data/artistas.js        → registro dos cantores (home + navegação entre páginas)
data/<slug>.js          → TODOS os dados do cantor (bio, vídeos, discografia…)
```

### Como adicionar um novo cantor

1. Crie `data/<slug>.js` copiando a estrutura de `data/toquinho.js`
   (mesmos campos: `slug`, `nome`, `trajetoriaIntro`, `linhaDoTempo`,
   `videos`, `discografia`, `premios`, `fontes`…).
2. Crie a página do cantor (`<slug>.html`) a partir de `toquinho.html`,
   trocando título/meta/OG e o `<script src="data/<slug>.js">`.
3. Acrescente o cantor em `data/artistas.js` (slug, nome, anos, chamada,
   foto) — ele entra automaticamente na home e no rodapé das outras páginas.
4. CSS e JS são reaproveitados sem alteração.

## Critérios editoriais

- **Nada sem fonte**: álbum, ano e faixa só entram com fonte verificável,
  citada na própria página. Divergências entre fontes são sinalizadas
  (ex.: ano de lançamento como intervalo `2011/2012`).
- **Discografia**: inclui álbuns solo, colaborações, trilhas, infantis,
  ao vivo, versões estrangeiras e coletâneas. Participações avulsas,
  compactos e reedições não são somados. O selo “faixas completas” indica
  lista integral verificada; “destaques”, apenas faixas de destaque.
- **Vídeos**: somente embeds testados um a um (disponíveis e incorporáveis),
  preferindo canais oficiais e gravadoras.
- **Fotografias**: somente imagens de licença livre verificada (ex.: Wikimedia
  Commons), com autor, licença e link do arquivo creditados na legenda.
  Nos dados, `fotoPrincipal` e o campo opcional `foto` de cada fase da
  `linhaDoTempo` carregam `src`, `alt`, `legenda`, `credito`, `licenca`,
  `licencaUrl` e `fonteUrl`.
- **Tecnologia**: HTML/CSS/JS puro, sem frameworks — rápido, acessível
  (âncoras, foco visível, `details/summary`, lazy load nos vídeos) e fácil de manter.

## Fontes principais

Site oficial do artista, Dicionário Cravo Albin da Música Popular Brasileira,
IMMuB, Itaú Cultural, Latin Grammy, Discografia Brasileira e Discogs
(listas completas de faixas). As fontes de cada página estão citadas nela mesma.
