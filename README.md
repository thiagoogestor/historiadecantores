# História de Cantores

Projeto de páginas biográficas sobre grandes nomes da música brasileira,
com pesquisa em fontes citadas, discografia verificada e vídeos oficiais testados.

**Primeiro capítulo: [Toquinho](https://thiagoogestor.github.io/historiadecantores/)**
— biografia por década (anos 1940 até hoje), 86 álbuns e projetos listados
com faixas completas ou de destaque, prêmios e fontes.

## Estrutura (pensada para crescer)

Os **dados** de cada artista ficam separados da **apresentação**, para que
novos cantores entrem sem reescrever layout nem lógica:

```
index.html          → página do Toquinho (estrutura e SEO/meta)
assets/style.css    → estilos compartilhados (preto, branco e verde militar)
assets/app.js       → renderização a partir dos dados (window.ARTISTA)
data/toquinho.js    → TODOS os dados do Toquinho (bio, vídeos, discografia…)
```

### Como adicionar um novo cantor

1. Crie `data/<cantor>.js` copiando a estrutura de `data/toquinho.js`
   (mesmos campos: `nome`, `linhaDoTempo`, `videos`, `discografia`, `premios`, `fontes`…).
2. Crie a página do cantor (ex.: `<cantor>.html`) a partir de `index.html`,
   trocando título/meta e o `<script src="data/<cantor>.js">`.
3. CSS e JS são reaproveitados sem alteração.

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
