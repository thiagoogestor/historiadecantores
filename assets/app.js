/* História de Cantores — renderização a partir de window.ARTISTA
   (definido em data/<cantor>.js). A mesma lógica serve para
   qualquer cantor do projeto: basta trocar o arquivo de dados. */

(function () {
  "use strict";
  var A = window.ARTISTA;
  if (!A) return;

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }


  /* Fotografia com legenda e crédito (licença livre, ex.: Wikimedia Commons).
     Espera { src, alt, legenda, credito, licenca, licencaUrl, fonteUrl }. */
  function figuraFoto(foto, classe) {
    var figure = el("figure", classe);
    var img = document.createElement("img");
    img.src = foto.src;
    img.alt = foto.alt;
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    figure.appendChild(img);

    var caption = el("figcaption");
    caption.appendChild(el("span", "foto-legenda", foto.legenda));
    caption.appendChild(document.createTextNode(" Foto: " + foto.credito + ", "));
    var lic = el("a", null, foto.licenca);
    lic.href = foto.licencaUrl;
    lic.target = "_blank";
    lic.rel = "noopener noreferrer license";
    caption.appendChild(lic);
    caption.appendChild(document.createTextNode(", via "));
    var fonte = el("a", null, "Wikimedia Commons");
    fonte.href = foto.fonteUrl;
    fonte.target = "_blank";
    fonte.rel = "noopener noreferrer";
    caption.appendChild(fonte);
    caption.appendChild(document.createTextNode("."));
    figure.appendChild(caption);
    return figure;
  }

  /* Hero */
  document.getElementById("hero-kicker").textContent = A.titulo;
  document.getElementById("hero-nome").textContent = A.nome;
  document.getElementById("hero-nome-completo").textContent = A.nomeCompleto;
  document.getElementById("hero-frase").textContent = "“" + A.frase + "”";
  document.getElementById("hero-nascimento").textContent = A.nascimento;
  document.getElementById("intro-texto").textContent = A.intro;
  var trajIntro = document.getElementById("trajetoria-intro");
  if (trajIntro && A.trajetoriaIntro) trajIntro.textContent = A.trajetoriaIntro;
  if (A.fotoPrincipal) {
    document.getElementById("foto-principal").appendChild(figuraFoto(A.fotoPrincipal, "foto foto-principal"));
  }

  /* Números */
  var numeros = document.getElementById("numeros");
  A.numeros.forEach(function (n) {
    var card = el("div", "numero");
    card.appendChild(el("div", "valor", n.valor));
    card.appendChild(el("div", "rotulo", n.rotulo));
    numeros.appendChild(card);
  });

  /* Linha do tempo */
  var timeline = document.getElementById("timeline");
  A.linhaDoTempo.forEach(function (item) {
    var div = el("article", "timeline-item");
    div.appendChild(el("div", "periodo", item.periodo));
    div.appendChild(el("h3", null, item.titulo));
    div.appendChild(el("p", null, item.texto));
    if (item.foto) div.appendChild(figuraFoto(item.foto, "foto foto-trajetoria"));
    timeline.appendChild(div);
  });

  /* Vídeos (lazy load, domínio youtube-nocookie) */
  var videos = document.getElementById("videos");
  A.videos.forEach(function (v) {
    var card = el("article", "video-card");
    var embed = el("div", "video-embed");
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + v.id;
    iframe.title = v.titulo + " — vídeo no YouTube";
    iframe.loading = "lazy";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    embed.appendChild(iframe);
    card.appendChild(embed);

    var info = el("div", "video-info");
    info.appendChild(el("h3", null, v.titulo));
    info.appendChild(el("div", "canal", "Canal: " + v.canal));
    info.appendChild(el("p", null, v.nota));
    card.appendChild(info);
    videos.appendChild(card);
  });

  /* Discografia por década, álbuns expansíveis */
  var disco = document.getElementById("discografia");
  A.discografia.forEach(function (grupo) {
    var secao = el("div", "disco-decada");
    var h3 = el("h3");
    h3.appendChild(el("span", null, grupo.decada));
    h3.appendChild(
      el("span", "contagem", grupo.albuns.length + (grupo.albuns.length === 1 ? " álbum" : " álbuns"))
    );
    secao.appendChild(h3);

    grupo.albuns.forEach(function (album) {
      var details = el("details", "album");
      var summary = document.createElement("summary");
      summary.appendChild(el("span", "ano", album.ano));
      summary.appendChild(el("span", "album-titulo", album.titulo));
      summary.appendChild(el("span", "album-tipo", album.tipo));
      var lista = album.faixas || album.destaques;
      if (lista) {
        summary.appendChild(
          el("span", "selo", album.faixas ? "faixas completas" : "destaques")
        );
      }
      details.appendChild(summary);

      var corpo = el("div", "faixas");
      if (lista) {
        corpo.appendChild(
          el(
            "p",
            null,
            album.faixas
              ? "Lista completa de faixas (verificada nas fontes):"
              : "Faixas de destaque verificadas (não é a lista completa do álbum):"
          )
        );
        var ol = document.createElement("ol");
        lista.forEach(function (faixa) {
          ol.appendChild(el("li", null, faixa));
        });
        corpo.appendChild(ol);
      } else {
        corpo.appendChild(
          el("p", null, "Álbum verificado nas fontes; lista de faixas ainda não detalhada nesta página.")
        );
      }
      details.appendChild(corpo);
      secao.appendChild(details);
    });

    disco.appendChild(secao);
  });

  document.getElementById("nota-discografia").textContent = A.notaDiscografia;
  var notaFotos = document.getElementById("nota-fotos");
  if (notaFotos && A.notaFotos) notaFotos.textContent = A.notaFotos;

  /* Prêmios */
  var premios = document.getElementById("premios");
  A.premios.forEach(function (p) {
    premios.appendChild(el("li", null, p));
  });

  /* Outros cantores (rodapé, a partir do registro data/artistas.js) */
  var outros = document.getElementById("outros-cantores");
  if (outros && window.ARTISTAS) {
    outros.appendChild(el("div", "outros-titulo", "Continue explorando"));
    var grade = el("div", "outros-grade");
    window.ARTISTAS.forEach(function (c) {
      if (c.slug === A.slug) return;
      var a = el("a", "outro-card");
      a.href = c.slug + ".html";
      var img = document.createElement("img");
      img.src = c.foto; img.alt = ""; img.loading = "lazy"; img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      a.appendChild(img);
      var txt = el("span", "outro-texto");
      txt.appendChild(el("span", "outro-nome", c.nome));
      txt.appendChild(el("span", "outro-anos", c.anos));
      a.appendChild(txt);
      grade.appendChild(a);
    });
    var home = el("a", "outro-card outro-home");
    home.href = "index.html";
    home.appendChild(el("span", "outro-texto", "← Página principal"));
    grade.appendChild(home);
    outros.appendChild(grade);
  }

  /* Fontes */
  var fontes = document.getElementById("fontes");
  A.fontes.forEach(function (f) {
    var li = document.createElement("li");
    var a = el("a", null, f.nome);
    a.href = f.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    li.appendChild(a);
    fontes.appendChild(li);
  });
})();
