/* ============================================================
   História de Cantores — dados do artista
   ------------------------------------------------------------
   Este arquivo contém SOMENTE os dados. A apresentação fica em
   index.html + assets/style.css + assets/app.js.
   Para adicionar um novo cantor ao projeto, crie um arquivo
   data/<cantor>.js com a mesma estrutura (window.ARTISTA) e
   uma página que o carregue.
   ============================================================ */

window.ARTISTA = {
  slug: "chico-buarque",
  nome: "Chico Buarque",
  nomeCompleto: "Francisco Buarque de Hollanda",
  titulo: "A unanimidade nacional",
  frase: "Amanhã vai ser outro dia — “Apesar de você” (1970)",
  nascimento: "19 de junho de 1944 · Rio de Janeiro, RJ",
  intro:
    "Cantor, compositor, dramaturgo e escritor. Filho do historiador Sérgio Buarque de Holanda, " +
    "Chico venceu o festival da TV Record de 1966 com “A banda”, driblou a censura da ditadura com " +
    "canções e peças que viraram clássicos, e construiu em paralelo uma obra literária premiada com " +
    "três Prêmios Jabuti e o Prêmio Camões, o maior da língua portuguesa.",

  trajetoriaIntro:
    "Da infância entre São Paulo e Roma ao Prêmio Camões: os fatos principais de cada fase, " +
    "pesquisados no site oficial, no Dicionário Cravo Albin, no IMMuB, na Enciclopédia Itaú Cultural " +
    "e em outras fontes citadas ao final da página.",

  /* Foto principal e fotos da trajetória: somente imagens de licença livre
     do Wikimedia Commons, com autor, licença e página do arquivo creditados
     na legenda. Estrutura reutilizável para os próximos cantores. */
  fotoPrincipal: {
    src: "https://upload.wikimedia.org/wikipedia/commons/1/14/Chico_buarque_-_porto_alegrers.jpg",
    alt: "Chico Buarque de pé ao microfone, tocando violão, durante apresentação em Porto Alegre em 2007",
    legenda: "Chico Buarque em apresentação em Porto Alegre, março de 2007.",
    credito: "Fernanda Steffen",
    licenca: "CC BY-SA 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by-sa/2.0/deed.pt_BR",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Chico_buarque_-_porto_alegrers.jpg"
  },

  numeros: [
    { valor: "1944", rotulo: "nascimento, no Rio de Janeiro" },
    { valor: "1966", rotulo: "“A banda” vence o festival da TV Record" },
    { valor: "47", rotulo: "álbuns listados nesta página" },
    { valor: "3", rotulo: "Prêmios Jabuti de literatura" },
    { valor: "2019", rotulo: "Prêmio Camões pelo conjunto da obra" }
  ],

  /* Linha do tempo por década. Fontes citadas ao final da página. */
  linhaDoTempo: [
    {
      periodo: "1944 – 1965",
      titulo: "Filho de Sérgio Buarque de Holanda, entre São Paulo e Roma",
      texto:
        "Francisco Buarque de Hollanda nasce em 19 de junho de 1944 no Rio de Janeiro, filho do historiador e jornalista Sérgio Buarque de Holanda, autor de “Raízes do Brasil”, e da pintora e pianista Maria Amélia Cesário Alvim; é irmão das cantoras Miúcha, Ana de Hollanda e Cristina Buarque. " +
        "Em 1946 a família se muda para São Paulo, onde o pai assume a direção do Museu do Ipiranga; em casa circulam intelectuais como Vinicius de Moraes e Paulo Vanzolini. " +
        "Em 1953, com o pai convidado a lecionar na Universidade de Roma, a família passa uma temporada na Itália: Chico fala inglês na escola, italiano nas ruas e compõe as primeiras marchinhas de Carnaval. " +
        "De volta ao Brasil em 1960, escreve crônicas no jornal “Verbâmidas”, do Colégio Santa Cruz, nome criado por ele. A primeira composição, “Canção dos olhos”, é de 1959, aos 15 anos; a primeira gravação, a marchinha “Marcha para um dia de sol”, sai na voz de Maricene Costa em 1964. " +
        "Em 1963 ingressa na Faculdade de Arquitetura e Urbanismo da USP, mas abandona o curso dois anos depois para se dedicar à música. Em 1965, a pedido de Roberto Freire, musica “Morte e Vida Severina”, de João Cabral de Melo Neto, para o TUCA, e apresenta “Sonho de um Carnaval” no I Festival Nacional de Música Popular Brasileira, da TV Excelsior."
    },
    {
      periodo: "Anos 1960",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Tom_Jobim_e_Chico_Buarque_no_Festival_Internacional_da_Can%C3%A7%C3%A3o_%28FIC%29_restored.jpg/1280px-Tom_Jobim_e_Chico_Buarque_no_Festival_Internacional_da_Can%C3%A7%C3%A3o_%28FIC%29_restored.jpg",
        alt: "Tom Jobim e Chico Buarque juntos no III Festival Internacional da Canção, em fotografia em preto e branco de 1968",
        legenda: "Tom Jobim e Chico Buarque no III Festival Internacional da Canção, outubro de 1968 — a dupla venceu com “Sabiá”.",
        credito: "Acervo Arquivo Nacional, Fundo Correio da Manhã (fotógrafo desconhecido; restauração de Wilfredor)",
        licenca: "domínio público",
        licencaUrl: "https://commons.wikimedia.org/wiki/File:Tom_Jobim_e_Chico_Buarque_no_Festival_Internacional_da_Can%C3%A7%C3%A3o_(FIC)_restored.jpg",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Tom_Jobim_e_Chico_Buarque_no_Festival_Internacional_da_Can%C3%A7%C3%A3o_(FIC)_restored.jpg"
      },
      titulo: "Festivais, “A banda” e o exílio na Itália",
      texto:
        "Em 1966, “A banda”, interpretada por Nara Leão, vence o Festival de Música Popular Brasileira da TV Record, empatada em primeiro lugar com “Disparada”, de Geraldo Vandré e Jair Rodrigues; Millôr Fernandes cunha então a alcunha de “unanimidade nacional”. No mesmo ano sai o primeiro álbum, “Chico Buarque de Hollanda”, com Toquinho ao violão. " +
        "Em 1967 faz sucesso com “Roda viva”, defendida por ele e pelo MPB-4 no festival da Record, e escreve a peça homônima, que estreia no Rio no início de 1968 com direção de José Celso Martinez Corrêa e Marieta Severo no elenco; em julho daquele ano, integrantes do Comando de Caça aos Comunistas invadem o Teatro Galpão, em São Paulo, espancam artistas e depredam o cenário. " +
        "Ainda em 1968 participa da Passeata dos Cem Mil e vence, como compositor em parceria com Tom Jobim, o III Festival Internacional da Canção com “Sabiá”, interpretada por Cynara e Cybele — vitória vaiada por um público que preferia “Pra não dizer que não falei de flores”, de Vandré. " +
        "Nos anos de chumbo que se seguem ao AI-5, parte em 1969 para um autoexílio na Itália, onde faz espetáculos com Toquinho e grava discos em italiano; retorna ao Brasil em 1970."
    },
    {
      periodo: "Anos 1970",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Chico_Buarque_de_Holanda_1_%281970%29.tif/lossy-page1-1280px-Chico_Buarque_de_Holanda_1_%281970%29.tif.jpg",
        alt: "Chico Buarque jovem, de terno, em fotografia em preto e branco do acervo do Arquivo Nacional",
        legenda: "Chico Buarque no início da carreira, em registro do Arquivo Nacional (Fundo Correio da Manhã); o arquivo é datado de 1970.",
        credito: "Acervo Arquivo Nacional, Fundo Correio da Manhã (fotógrafo desconhecido)",
        licenca: "domínio público",
        licencaUrl: "https://commons.wikimedia.org/wiki/File:Chico_Buarque_de_Holanda_1_(1970).tif",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Chico_Buarque_de_Holanda_1_(1970).tif"
      },
      titulo: "Censura, Julinho da Adelaide e o teatro",
      texto:
        "De volta da Itália, Chico se torna um dos artistas mais visados pela censura da ditadura: “Apesar de você” e “Cálice”, esta com Gilberto Gil, são proibidas, e para driblar os censores ele cria o pseudônimo Julinho da Adelaide — que chegou a ter cédula de identidade e a conceder entrevista —, autor de três canções: “Milagre brasileiro”, “Acorda amor” e “Jorge Maravilha”. " +
        "Em 1971 lança “Construção”, marco da MPB com arranjos de Rogério Duprat; em 1972 atua e compõe para o cinema em “Quando o Carnaval chegar”, de Cacá Diegues, ao lado de Maria Bethânia e Nara Leão, e divide o palco com Caetano Veloso no álbum ao vivo gravado em Salvador. " +
        "No teatro, escreve com Ruy Guerra “Calabar: o elogio da traição”, proibida em 1974 às vésperas da estreia — a censura vetou até o nome “Calabar” e a divulgação da proibição, e o disco com as canções saiu com capa branca e título mudado para “Chico Canta”. " +
        "Com Paulo Pontes, escreve “Gota d’Água” (1975), tragédia urbana em versos inspirada em “Medeia”, e depois “Ópera do Malandro” (1978), a partir de John Gay e de Brecht e Weill. Em 1976, “Meu caro amigo” transforma em carta musicada a correspondência com Augusto Boal, exilado em Lisboa. " +
        "É também a década do “eu lírico” feminino em canções como “Olhos nos olhos”, “Teresinha”, “Atrás da porta” e “Folhetim”, gravadas por Maria Bethânia, Elis Regina e Gal Costa, e do disco infantil “Os Saltimbancos” (1977)."
    },
    {
      periodo: "Anos 1980",
      titulo: "Redemocratização, cinema e balés",
      texto:
        "Com a abertura política, “Apesar de você” finalmente entra num álbum, o “Chico Buarque” de 1978, e a década seguinte consolida sua presença no cinema e nos palcos. Compõe temas para filmes como “Bye Bye Brasil”, “Dona Flor e seus dois maridos” e “Eu te amo”, adapta “Os Saltimbancos” para o filme com os Trapalhões (1981) e vê “Ópera do Malandro” virar filme de Ruy Guerra, com trilha lançada em 1985. " +
        "Com Edu Lobo, parceiro constante ao lado de Francis Hime, compõe as trilhas dos balés “O Grande Circo Místico” (1983), para o Balé Teatro Guaíra, que rende clássicos como “Beatriz” e “A história de Lily Braun”, e “Dança da meia-lua” (1988). " +
        "Lança seu único disco em espanhol, “Chico Buarque en Español” (1982), com versões de Daniel Viglietti, e álbuns solo como “Vida” (1980), “Almanaque” (1981) — com “O meu guri” —, “Francisco” (1987) e o disco conhecido como “Morro Dois Irmãos” (1989). " +
        "Em 1986 divide com Caetano Veloso o programa de TV “Chico & Caetano”, registrado no álbum ao vivo “Melhores Momentos de Chico & Caetano”."
    },
    {
      periodo: "Anos 1990",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Chico_na_Mangueira_%28Carnaval_1998%29.jpg",
        alt: "Chico Buarque no Sambódromo da Marquês de Sapucaí durante o desfile da Mangueira em sua homenagem, no Carnaval de 1998",
        legenda: "Homenageado pela Estação Primeira de Mangueira no Carnaval de 1998, no Sambódromo da Marquês de Sapucaí.",
        credito: "Rodrigo Propósito",
        licenca: "CC BY-SA 2.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/2.0/deed.pt_BR",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Chico_na_Mangueira_(Carnaval_1998).jpg"
      },
      titulo: "A virada para a literatura",
      texto:
        "Depois da turnê registrada no álbum ao vivo gravado no Zénith de Paris (1990), Chico reduz o ritmo de discos e se volta à literatura: “Estorvo” (1991) vence o Prêmio Jabuti de melhor romance, e “Benjamim” (1995) confirma o romancista, mais tarde adaptado ao cinema. Antes, já havia publicado a novela “Fazenda Modelo” (1974) e o infantil “Chapeuzinho Amarelo” (1979). " +
        "Na música, lança “Paratodos” (1993), cuja capa reproduz uma foto de delegacia da adolescência, e “Uma Palavra” (1995), de regravações com novos arranjos. " +
        "Em 1997 grava o EP “Terra”, do livro de fotografias de Sebastião Salgado, com direitos doados ao MST, e o álbum “Chico Buarque de Mangueira”, em homenagem à escola que o levaria como enredo no Carnaval de 1998. " +
        "“As Cidades” (1998) e o álbum ao vivo duplo “Chico Ao Vivo” (1999) fecham a década."
    },
    {
      periodo: "Anos 2000",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Chico_buarque_canecao2007.jpg",
        alt: "Chico Buarque tocando violão no palco do Canecão, no Rio de Janeiro, em 2007",
        legenda: "Show no Canecão, Rio de Janeiro, em 2007 — a temporada que gerou o álbum “Carioca Ao Vivo”.",
        credito: "João Ximenes",
        licenca: "CC BY 2.0",
        licencaUrl: "https://creativecommons.org/licenses/by/2.0/deed.pt_BR",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Chico_buarque_canecao2007.jpg"
      },
      titulo: "“Budapeste”, “Leite Derramado” e dois Jabutis de Livro do Ano",
      texto:
        "Em 2001, as canções de “Cambaio”, musical de Adriana e João Falcão com músicas dele e de Edu Lobo, vencem o Grammy Latino de Melhor Álbum de MPB. " +
        "Na literatura, “Budapeste” (2003) e “Leite Derramado” (2009) vencem o Prêmio Jabuti de Livro do Ano — em 2004 e 2010, respectivamente — e são adaptados ao cinema; “Leite Derramado” também recebe o Prêmio Portugal Telecom (hoje Oceanos). " +
        "Na música, lança “Carioca” (2006), acompanhado do documentário “Desconstrução”, e o registro ao vivo da turnê, gravado no Canecão e lançado em 2007 pela Biscoito Fino, sua gravadora desde então."
    },
    {
      periodo: "Anos 2010",
      titulo: "“Caravanas” e o Prêmio Camões",
      texto:
        "Lança os álbuns “Chico” (2011) e “Na Carreira – Ao Vivo” (2012) e os romances “O Irmão Alemão” (2014) e “Essa Gente” (2019). Em 2017 recebe na França o Prêmio Roger Caillois pelo conjunto da obra literária. " +
        "“Caravanas” (2017), com participações de Chico Brown, Clara Buarque e Rafael Mike, vence dois Grammys Latinos em 2018: Melhor Álbum de MPB e Melhor Canção em Língua Portuguesa, por “As Caravanas”; “Tua cantiga”, parceria com Cristóvão Bastos, vence o Prêmio da Música Brasileira de melhor canção. A turnê do disco percorre dez cidades brasileiras, Lisboa e Porto, com 75 apresentações. " +
        "Em 21 de maio de 2019, é anunciado o Prêmio Camões, o maior troféu literário da língua portuguesa, pelo conjunto da obra, em decisão unânime do júri."
    },
    {
      periodo: "Anos 2020 – hoje",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/9/9f/24.04.2023_-_Cerim%C3%B4nia_de_Entrega_do_Pr%C3%AAmio_Cam%C3%B5es_a_Chico_Buarque_%2852847314847%29_%28cropped%29.jpg",
        alt: "Chico Buarque segurando o diploma do Prêmio Camões durante a cerimônia de entrega no Palácio de Queluz, em Portugal, em 2023",
        legenda: "Cerimônia de entrega do Prêmio Camões, no Palácio Nacional de Queluz, Portugal, 24 de abril de 2023.",
        credito: "Ricardo Stuckert/PR (Palácio do Planalto)",
        licenca: "CC BY 2.0",
        licencaUrl: "https://creativecommons.org/licenses/by/2.0/deed.pt_BR",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:24.04.2023_-_Cerim%C3%B4nia_de_Entrega_do_Pr%C3%AAmio_Cam%C3%B5es_a_Chico_Buarque_(52847314847)_(cropped).jpg"
      },
      titulo: "Camões entregue, “Que tal um samba?” e novos livros",
      texto:
        "O diploma do Prêmio Camões, que o então presidente Jair Bolsonaro se recusou a assinar, só é entregue em 24 de abril de 2023, no Palácio Nacional de Queluz, em Sintra, com a presença dos presidentes Lula e Marcelo Rebelo de Sousa; no discurso, Chico homenageia o pai e menciona a origem judaica sefardita da família, recém-descoberta. " +
        "Publica os contos de “Anos de chumbo e outros contos” (2021) e a ficção “Bambino a Roma” (2024), a partir das lembranças da infância na Itália. " +
        "Em fevereiro de 2023 grava no Vivo Rio, ao lado de Mônica Salmaso, o show que vira o álbum duplo “Que Tal um Samba? – Ao Vivo”, lançado em novembro daquele ano com 31 faixas — a síntese de quase seis décadas de canções."
    }
  ],

  /* Vídeos verificados um a um via oEmbed do YouTube (disponíveis e incorporáveis). */
  videos: [
    { id: "LZJ6QGSpVSk", titulo: "Apesar de Você", canal: "Chico Buarque - Topic", nota: "O hino contra a ditadura, na gravação de 1978 com MPB4 e Quarteto em Cy." },
    { id: "suia_i5dEZc", titulo: "Construção (Vídeo Oficial)", canal: "Biscoito Fino", nota: "A canção-título do álbum de 1971, marco da MPB." },
    { id: "dk8arhNQta0", titulo: "Tua Cantiga (Clipe Oficial)", canal: "Biscoito Fino", nota: "Parceria com Cristóvão Bastos, do álbum “Caravanas” (2017); Prêmio da Música Brasileira de melhor canção." },
    { id: "6TtjniGQqAc", titulo: "As Caravanas (Vídeo Oficial)", canal: "Biscoito Fino", nota: "Grammy Latino 2018 de Melhor Canção em Língua Portuguesa." },
    { id: "hKSGc31K4nQ", titulo: "Que Tal Um Samba? — com Mônica Salmaso (ao vivo)", canal: "Biscoito Fino", nota: "Registro do show gravado no Vivo Rio em fevereiro de 2023." },
    { id: "w2e_flBNxLE", titulo: "Caravanas Ao Vivo (show completo)", canal: "Biscoito Fino", nota: "A turnê de “Caravanas” na íntegra, gravada no Tom Brasil em 2018." }
  ],

  /* Discografia verificada item a item nas fontes citadas ao final da página.
     Inclui álbuns solo, colaborações, trilhas de teatro, cinema e balé,
     infantis, ao vivo, versões em italiano e espanhol e o EP “Terra”.
     Coletâneas, compactos, DVDs, participações avulsas e reedições não foram
     somados. "faixas" = lista completa verificada; "destaques" = faixas de
     destaque verificadas (não é a lista completa do álbum). */
  discografia: [
    { decada: "Anos 1960", albuns: [
      { ano: "1966", titulo: "Chico Buarque de Hollanda", tipo: "Solo", faixas: ["A Banda","Tem Mais Samba","A Rita","Ela e Sua Janela","Madalena Foi pro Mar","Pedro Pedreiro","Amanhã, Ninguém Sabe","Você Não Ouviu","Juca","Olê, Olá","Meu Refrão","Sonho de um Carnaval"] },
      { ano: "1966", titulo: "Morte e Vida Severina", tipo: "Trilha teatral do TUCA, sobre João Cabral de Melo Neto", faixas: ["De Sua Formosura","Severino / O Rio / Notícias do Alto Sertão","Mulher na Janela","Homens de Pedra","Todo o Céu e a Terra","Encontro com o Canavial","Funeral de um Lavrador","Chegada ao Recife","As Ciganas","Despedida do Agreste","O Outro Recife","Fala do Mestre Carpina"] },
      { ano: "1967", titulo: "Chico Buarque de Hollanda Vol. 2", tipo: "Solo", faixas: ["Noite dos Mascarados","Logo Eu?","Com Açúcar, com Afeto","Fica","Lua Cheia","Quem Te Viu, Quem Te Vê","Realejo","Ano Novo","A Televisão","Será Que Cristina Volta?","Morena dos Olhos d’Água","Um Chorinho"] },
      { ano: "1968", titulo: "Chico Buarque de Hollanda Vol. 3", tipo: "Solo", faixas: ["Ela Desatinou","Retrato em Branco e Preto","Januária","Desencontro","Carolina","Roda Viva","O Velho","Até Pensei","Sem Fantasia","Até Segunda-Feira","Funeral de um Lavrador","Tema para Morte e Vida Severina"] },
      { ano: "1968/1969", titulo: "Chico Buarque de Hollanda na Itália", tipo: "Solo · gravado em Roma, em italiano", faixas: ["Far Niente (Bom Tempo)","La Banda (A Banda)","Juca","Olê, Olá","Rita (A Rita)","Non Vuoi Ascoltar (Você Não Ouviu)","Una Mia Canzone (Meu Refrão)","C’è Più Samba (Tem Mais Samba)","Maddalena è Andata Via (Madalena Foi pro Mar)","Carolina","Pedro Pedreiro","La TV (A Televisão)"] }
    ]},
    { decada: "Anos 1970", albuns: [
      { ano: "1970", titulo: "Per un Pugno di Samba", tipo: "Solo · em italiano, arranjos de Ennio Morricone", faixas: ["Rotativa (Roda Viva)","Samba e Amore (Samba e Amor)","Sogno di un Carnevale (Sonho de um Carnaval)","Lei No, Lei Sta Ballando (Ela Desatinou)","Il Nome di Maria (Não Fala de Maria)","Funerale di un Contadino (Funeral de um Lavrador)","In Te (Mulher, Vou Dizer Quanto Te Amo)","Queste e Quelle (Umas e Outras)","Tu Sei Una di Noi (Quem Te Viu, Quem Te Vê)","Nicanor","In Memoria di un Congiurato (Tema de Os Inconfidentes)","Ed Ora Dico Sul Serio (Agora Falando Sério)"] },
      { ano: "1970", titulo: "Chico Buarque de Hollanda – Nº 4", tipo: "Solo", faixas: ["Essa Moça Tá Diferente","Não Fala de Maria","Ilmo. Sr. Ciro Monteiro ou Receita pra Virar Casaca de Neném","Agora Falando Sério","Gente Humilde","Nicanor","Rosa dos Ventos","Samba e Amor","Pois É","Cara a Cara","Mulher, Vou Dizer Quanto Te Amo","Os Inconfidentes / Tema de “Os Inconfidentes”"] },
      { ano: "1971", titulo: "Construção", tipo: "Solo", faixas: ["Deus Lhe Pague","Cotidiano","Desalento","Construção","Cordão","Olha Maria","Samba de Orly","Valsinha","Minha História (Gesubambino)","Acalanto"] },
      { ano: "1972", titulo: "Quando o Carnaval Chegar", tipo: "Trilha do filme de Cacá Diegues, com Maria Bethânia, Nara Leão e MPB-4", faixas: ["Mambembe (tema de abertura)","Baioque","Caçada","Mais uma Estrela","Quando o Carnaval Chegar","Minha Embaixada Chegou","Soneto (instrumental)","Mambembe","Soneto","Partido Alto","Bom Conselho","Frevo","Formosa","Cantores do Rádio"] },
      { ano: "1972", titulo: "Caetano e Chico Juntos e ao Vivo", tipo: "Ao vivo, com Caetano Veloso", faixas: ["Bom Conselho","Partido Alto","Tropicália","Morena dos Olhos d’Água","A Rita / Esse Cara","Atrás da Porta","Você Não Entende Nada / Cotidiano","Bárbara","Ana de Amsterdam","Janelas Abertas Nº 2","Os Argonautas"] },
      { ano: "1973", titulo: "Chico Canta", tipo: "Canções de “Calabar”, com arranjos de Edu Lobo", faixas: ["Prólogo: O Elogio da Traição","Cala a Boca, Bárbara","Tatuagem","Ana de Amsterdam","Bárbara","Não Existe Pecado ao Sul do Equador / Boi Voador Não Pode","Fado Tropical","Tira as Mãos de Mim","Cobra de Vidro","Vence na Vida Quem Diz Sim","Fortaleza"] },
      { ano: "1974", titulo: "Sinal Fechado", tipo: "Solo · canções de outros autores", faixas: ["Festa Imodesta","Copo Vazio","Filosofia","O Filho Que Eu Quero Ter","Cuidado com a Outra","Lágrima","Acorda Amor","Lígia","Sem Compromisso","Você Não Sabe Amar","Me Deixe Mudo","Sinal Fechado"] },
      { ano: "1975", titulo: "Chico Buarque & Maria Bethânia ao Vivo", tipo: "Ao vivo no Canecão, com Maria Bethânia", faixas: ["Olê, Olá","Sonho Impossível","Sinal Fechado","Sem Fantasia","Sem Açúcar","Com Açúcar, com Afeto","Camisola do Dia","Notícia de Jornal","Gota d’Água","Tanto Mar (instrumental)","Foi Assim","Flor da Idade","Bem Querer","Cobras e Lagartos","Gita","Quem Te Viu, Quem Te Vê","Vai Levando","Noite dos Mascarados"] },
      { ano: "1976", titulo: "Meus Caros Amigos", tipo: "Solo", faixas: ["O Que Será (À Flor da Terra)","Mulheres de Atenas","Olhos nos Olhos","Você Vai Me Seguir","Vai Trabalhar Vagabundo","Corrente","A Noiva da Cidade","Passaredo","Basta um Dia","Meu Caro Amigo"] },
      { ano: "1977", titulo: "Os Saltimbancos", tipo: "Infantil · adaptação de Bacalov e Bardotti", faixas: ["Bicharia","O Jumento","Um Dia de Cão","A Galinha","História de uma Gata","A Cidade Ideal","Minha Canção","A Pousada do Bom Barão","A Batalha (instrumental)","Todos Juntos","Esconde-Esconde","Todos Juntos (reprise)","Bicharia (reprise)"] },
      { ano: "1977", titulo: "Gota d’Água", tipo: "Trilha teatral, com Bibi Ferreira", faixas: ["Flor da Idade","Entrada de Joana","Monólogo do Povo","Bem Querer","Desabafo de Joana para Jasão","Joana e as Vizinhas","Gota d’Água","Joana Promete","Basta um Dia","Ritual","Veneno","Morte"] },
      { ano: "1978", titulo: "Chico Buarque", tipo: "Solo", faixas: ["Feijoada Completa","Cálice","Trocando em Miúdos","O Meu Amor","Homenagem ao Malandro","Até o Fim","Pedaço de Mim","Pivete","Pequeña Serenata Diurna","Tanto Mar","Apesar de Você"] },
      { ano: "1979", titulo: "Ópera do Malandro", tipo: "Trilha teatral · vários intérpretes (LP duplo)", faixas: ["O Malandro","Hino de Duran","Viver de Amor","Uma Canção Desnaturada","Tango do Covil","Doze Anos","O Casamento dos Pequenos Burgueses","Terezinha","Homenagem ao Malandro","Folhetim","Ai, Se Eles Me Pegam Agora","O Meu Amor","Se Eu Fosse o Teu Patrão","Geni e o Zepelim","Pedaço de Mim","Ópera","O Malandro Nº 2"] }
    ]},
    { decada: "Anos 1980", albuns: [
      { ano: "1980", titulo: "Vida", tipo: "Solo", faixas: ["Vida","Mar e Lua","Deixe a Menina","Já Passou","Bastidores","Qualquer Canção","Fantasia","Eu Te Amo","De Todas as Maneiras","Morena de Angola","Bye Bye Brasil","Não Sonho Mais"] },
      { ano: "1981", titulo: "Almanaque", tipo: "Solo", faixas: ["As Vitrines","Ela É Dançarina","O Meu Guri","A Voz do Dono e o Dono da Voz","Almanaque","Tanto Amar","Angélica","Moto-Contínuo","Amor Barato"] },
      { ano: "1981", titulo: "Os Saltimbancos Trapalhões", tipo: "Trilha do filme, com Os Trapalhões", faixas: ["Piruetas","Hollywood","Alô, Liberdade","A Cidade dos Artistas","História de uma Gata","Rebichada","Minha Canção","Meu Caro Barão","Todos Juntos"] },
      { ano: "1982", titulo: "Chico Buarque en Español", tipo: "Solo · em espanhol, versões de Daniel Viglietti", faixas: ["Que Será (O Que Será – À Flor da Terra)","Mar y Luna","Geni y el Zepelín","A Pesar de Usted","Querido Amigo","Construcción","Te Amo","Cotidiano","Acalanto","Mambembe"] },
      { ano: "1983", titulo: "Para Viver um Grande Amor", tipo: "Trilha do filme · vários intérpretes, direção musical de Tom Jobim", faixas: ["Samba do Carioca","Sabe Você?","Sinhazinha (Despertar)","Desejo","A Violeira","Imagina","Tanta Saudade","A Primavera","Sinhazinha (Despedida)","Samba do Grande Amor","Meninos, Eu Vi"] },
      { ano: "1983", titulo: "O Grande Circo Místico", tipo: "Trilha de balé, com Edu Lobo · vários intérpretes", faixas: ["Abertura do Circo (instrumental)","Beatriz","Valsa dos Clowns","Opereta do Casamento","A História de Lily Braun","Meu Namorado","Sobre Todas as Coisas","A Bela e a Fera","Ciranda da Bailarina","O Circo Místico","Na Carreira"] },
      { ano: "1984", titulo: "Chico Buarque", tipo: "Solo", faixas: ["Pelas Tabelas","Brejo da Cruz","Tantas Palavras","Mano a Mano","Samba do Grande Amor","Como Se Fosse a Primavera (Canción)","Suburbano Coração","Mil Perdões","As Cartas","Vai Passar"] },
      { ano: "1985", titulo: "O Corsário do Rei", tipo: "Trilha teatral, peça de Augusto Boal", faixas: ["Verdadeira Embolada","Show Bizz","A Mulher de Cada Porto","Opereta do Moribundo","Bancarrota Blues","Tango de Nancy","Choro Bandido","Salmo","Acalanto","O Corsário do Rei","Meia-Noite"] },
      { ano: "1985", titulo: "Malandro", tipo: "Convidados cantando Chico Buarque", faixas: ["A Volta do Malandro","Las Muchachas de Copacabana","Hino da Repressão (Hino de Duran)","O Último Blues","Tango do Covil","Sentimental","Aquela Mulher","Palavra de Mulher","Hino da Repressão (2º Turno)","Rio 42"] },
      { ano: "1985", titulo: "Ópera do Malandro – Trilha do Filme", tipo: "Trilha do filme de Ruy Guerra, com os atores cantando", faixas: ["A Volta do Malandro","Las Muchachas de Copacabana","Tema da Geni (instrumental)","Hino da Repressão (Hino de Duran)","Aquela Mulher","Viver do Amor","Sentimental","Desafio do Malandro","O Último Blues","Palavra de Mulher","O Meu Amor","Tango do Covil","Uma Canção Desnaturada","Rio 42","Pedaço de Mim"] },
      { ano: "1986", titulo: "Melhores Momentos de Chico & Caetano", tipo: "Ao vivo, com Caetano Veloso", faixas: ["Festa Imodesta","Billy Jean","Roberto Corta Essa","Adiós Nonino","Tiro de Misericórdia","Não Quero Saber Mais Dela","London, London","Águas de Março","Sentimental","Luz Negra","Merda"] },
      { ano: "1987", titulo: "Francisco", tipo: "Solo", faixas: ["O Velho Francisco","As Minhas Meninas","Uma Menina","Estação Derradeira","Bancarrota Blues","Ludo Real","Todo o Sentimento","Lola","Cadê Você (Leila XIV)","Cantando no Toró"] },
      { ano: "1988", titulo: "Dança da Meia-Lua", tipo: "Trilha de balé, com Edu Lobo", destaques: ["Valsa Brasileira","Frevo Diabo","Tablados","A Permuta dos Santos","Meio-Dia, Meia-Lua (Na Ilha de Lia, no Barco de Rosa)"] },
      { ano: "1989", titulo: "Chico Buarque", tipo: "Solo · conhecido como “Morro Dois Irmãos”", faixas: ["Morro Dois Irmãos","Trapaças","Na Ilha de Lia, no Barco de Rosa (Meio-Dia, Meia-Lua)","Baticum","A Permuta dos Santos","O Futebol","A Mais Bonita","Uma Palavra","Tanta Saudade","Valsa Brasileira"] }
    ]},
    { decada: "Anos 1990", albuns: [
      { ano: "1990", titulo: "Chico Buarque ao Vivo – Paris, Le Zénith", tipo: "Ao vivo em Paris (LP duplo)", faixas: ["Apresentação / Desalento","A Rita","Samba do Grande Amor","Gota d’Água","As Vitrines","A Volta do Malandro","Partido Alto","Sem Compromisso","Deixe a Menina","Suburbano Coração","Palavra de Mulher","Todo o Sentimento","Joana Francesa","Rio 42","Não Existe Pecado ao Sul do Equador","Brejo da Cruz","O Que Será (À Flor da Pele)","Vai Passar","Samba de Orly","João e Maria","Eu Quero um Samba / Essa Moça Tá Diferente"] },
      { ano: "1993", titulo: "Paratodos", tipo: "Solo", faixas: ["Paratodos","Choro Bandido","Tempo e Artista","De Volta ao Samba","Sobre Todas as Coisas","Outra Noite","Biscate","Romance","Futuros Amantes","Piano na Mangueira","Pivete","A Foto da Capa"] },
      { ano: "1995", titulo: "Uma Palavra", tipo: "Solo · regravações com novos arranjos", faixas: ["Estação Derradeira","Morro Dois Irmãos","Ela É Dançarina","Samba e Amor","A Rosa","Joana Francesa","O Futebol","Ela Desatinou","Quem Te Viu, Quem Te Vê","Pelas Tabelas","Eu Te Amo","Valsa Brasileira","Amor Barato","Vida","Uma Palavra"] },
      { ano: "1997", titulo: "Terra", tipo: "EP do livro de Sebastião Salgado", faixas: ["Assentamento","Brejo da Cruz","Levantados do Chão","Fantasia"] },
      { ano: "1997", titulo: "Chico Buarque de Mangueira", tipo: "Com convidados do samba · homenagem à Mangueira", destaques: ["Chão de Esmeraldas","Estação Derradeira","Piano na Mangueira","Capital do Samba"] },
      { ano: "1998", titulo: "As Cidades", tipo: "Solo", faixas: ["Carioca","Iracema Voou","Sonhos Sonhos São","A Ostra e o Vento","Xote de Navegação","Você, Você","Assentamento","Injuriado","Aquela Mulher","Cecília","Chão de Esmeraldas"] },
      { ano: "1999", titulo: "Chico Ao Vivo", tipo: "Ao vivo (CD duplo)", faixas: ["Paratodos","Amor Barato","A Noiva da Cidade","A Volta do Malandro","Homenagem ao Malandro","A Ostra e o Vento","Sem Você","Cecília","Aquela Mulher","Sob Medida","O Meu Amor","Teresinha","Injuriado","Quem Te Viu, Quem Te Vê","As Vitrines","Iracema Voou","Assentamento","Como Se Fosse a Primavera","Cotidiano","Bancarrota Blues","Xote de Navegação","Construção","Sonhos Sonhos São","Carioca","Capital do Samba / Chão de Esmeraldas","Futuros Amantes","Vai Passar","João e Maria"] }
    ]},
    { decada: "Anos 2000", albuns: [
      { ano: "2001", titulo: "Cambaio", tipo: "Com Edu Lobo · canções do musical “Cambaio”", faixas: ["Cambaio","Uma Canção Inédita","Lábia","A Moça do Sonho","Ode aos Ratos","Quase Memória (instrumental)","Veneta","Noite de Verão","A Fábrica (instrumental)","Cantiga de Acordar"] },
      { ano: "2006", titulo: "Carioca", tipo: "Solo · CD + DVD com o documentário “Desconstrução”", faixas: ["Subúrbio","Outros Sonhos","Ode aos Ratos","Dura na Queda","Porque Era Ela, Porque Era Eu","As Atrizes","Ela Faz Cinema","Bolero Blues","Renata Maria","Leve","Sempre","Imagina"] },
      { ano: "2007", titulo: "Carioca Ao Vivo", tipo: "Ao vivo no Canecão", faixas: ["Voltei a Cantar / Mambembe / Dura na Queda","O Futebol","Morena de Angola","Renata Maria","Outros Sonhos","Imagina","Porque Era Ela, Porque Era Eu","Sempre","Mil Perdões","A História de Lilly Braun","A Bela e a Fera","Ela É Dançarina","As Atrizes","Ela Faz Cinema","Eu Te Amo","Palavra de Mulher","Leve","Bolero Blues","As Vitrines","Subúrbio","Morro Dois Irmãos","Futuros Amantes","Bye Bye Brasil / Cantando no Toró / Grande Hotel","Ode aos Ratos","Na Carreira","Deixe a Menina","Sem Compromisso","Quem Te Viu, Quem Te Vê","João e Maria"] }
    ]},
    { decada: "Anos 2010", albuns: [
      { ano: "2011", titulo: "Chico", tipo: "Solo", faixas: ["Querido Diário","Rubato","Essa Pequena","Tipo um Baião","Se Eu Soubesse","Sem Você Nº 2","Sou Eu","Nina","Barafunda","Sinhá"] },
      { ano: "2012", titulo: "Na Carreira – Ao Vivo", tipo: "Ao vivo no Vivo Rio (CD duplo)", faixas: ["O Velho Francisco","De Volta ao Samba","Desalento","Injuriado","Querido Diário","Rubato","Choro Bandido","Essa Pequena","Tipo um Baião","Se Eu Soubesse","Sem Você Nº 2","Bastidores","Todo o Sentimento","O Meu Amor","Teresinha","Ana de Amsterdam","Anos Dourados","Sob Medida","Nina","Valsa Brasileira","Geni e o Zepelim","Sou Eu","Tereza da Praia","A Violeira","Baioque","Rap de Cálice","Sinhá","Barafunda","Futuros Amantes","Na Carreira"] },
      { ano: "2017", titulo: "Caravanas", tipo: "Solo", faixas: ["Tua Cantiga","Blues pra Bia","A Moça do Sonho","Jogo de Bola","Massarandupió","Dueto","Casualmente","Desaforos","As Caravanas"] },
      { ano: "2018", titulo: "Caravanas – Ao Vivo", tipo: "Ao vivo", destaques: ["Partido Alto","Casualmente","Retrato em Branco e Preto","Dueto","Jogo de Bola","Tua Cantiga","Sabiá","Gota d’Água","As Caravanas","Geni e o Zepelim","Paratodos"] }
    ]},
    { decada: "Anos 2020", albuns: [
      { ano: "2023", titulo: "Que Tal um Samba? – Ao Vivo", tipo: "Ao vivo, com Mônica Salmaso (CD duplo)", faixas: ["Todos Juntos","Mar e Lua","Passaredo","Bom Tempo","Beatriz","Paratodos","O Velho Francisco","Sinhá","Sem Fantasia","Biscate","Imagina","Choro Bandido","Sob Medida","Bastidores","Mil Perdões","Samba do Grande Amor","Injuriado","Tipo um Baião","As Minhas Meninas","Uma Canção Desnaturada","Morro Dois Irmãos","Futuros Amantes","Assentamento","Bancarrota Blues","Tua Cantiga","Meu Guri","As Caravanas","Que Tal um Samba?","Maninha","Noite dos Mascarados","João e Maria"] }
    ]}
  ],

  premios: [
    "Festival de Música Popular Brasileira da TV Record (1966) — primeiro lugar com “A banda”, empatada com “Disparada”",
    "III Festival Internacional da Canção (1968) — “Sabiá”, em parceria com Tom Jobim",
    "Prêmio Molière de melhor autor teatral — “Gota d’Água”, com Paulo Pontes (1976), e “Ópera do Malandro” (1979)",
    "Prêmio Jabuti de melhor romance por “Estorvo” (1992)",
    "Grammy Latino de Melhor Álbum de MPB por “Cambaio”, com Edu Lobo (2002)",
    "Prêmio Jabuti de Livro do Ano por “Budapeste” (2004) e por “Leite Derramado” (2010)",
    "Prêmio Portugal Telecom (hoje Oceanos) por “Leite Derramado” (2010)",
    "Prêmio Roger Caillois, na França, pelo conjunto da obra literária (2017)",
    "Grammy Latino de Melhor Álbum de MPB por “Caravanas” e de Melhor Canção em Língua Portuguesa por “As Caravanas” (2018)",
    "Prêmio da Música Brasileira de melhor canção por “Tua cantiga”, com Cristóvão Bastos (2018)",
    "Prêmio Camões pelo conjunto da obra (2019), entregue em 2023 no Palácio de Queluz, em Portugal"
  ],

  fontes: [
    { nome: "Site oficial de Chico Buarque", url: "https://www.chicobuarque.com.br/" },
    { nome: "Dicionário Cravo Albin da Música Popular Brasileira — Chico Buarque", url: "https://dicionariompb.com.br/artista/chico-buarque/" },
    { nome: "IMMuB — Instituto Memória Musical Brasileira", url: "https://immub.org/artista/chico-buarque" },
    { nome: "Enciclopédia Itaú Cultural — Chico Buarque", url: "https://enciclopedia.itaucultural.org.br/pessoa12512/chico-buarque" },
    { nome: "Latin Grammy — Melhor Álbum de MPB (vencedores de 2002 e 2018)", url: "https://www.latingrammy.com/en/awards/categories/best-mpb-musica-popular-brasileira-album/" },
    { nome: "Governo de Portugal — Chico Buarque é o vencedor do Prêmio Camões 2019", url: "https://portugal.gov.pt/gc21/comunicacao/comunicados/chico-buarque-e-o-vencedor-do-premio-camoes-2019" },
    { nome: "Wikipedia (pt) — Chico Buarque", url: "https://pt.wikipedia.org/wiki/Chico_Buarque" },
    { nome: "Wikipedia (pt) — Discografia de Chico Buarque", url: "https://pt.wikipedia.org/wiki/Discografia_de_Chico_Buarque" },
    { nome: "Discografia Brasileira (Discos do Brasil) — Chico Buarque", url: "https://discografia.discosdobrasil.com.br/compositor/chico-buarque" },
    { nome: "Discogs — fichas de álbuns (listas de faixas)", url: "https://www.discogs.com/artist/312060" },
    { nome: "Wikimedia Commons — categoria Chico Buarque (fotografias de licença livre)", url: "https://commons.wikimedia.org/wiki/Category:Chico_Buarque" }
  ],

  notaFotos:
    "Fotografias: somente imagens de licença livre do Wikimedia Commons, creditadas em cada legenda " +
    "com autor, licença e link para a página do arquivo. A foto principal (Porto Alegre, 2007) é de " +
    "Fernanda Steffen, CC BY-SA 2.0; as de 1968 e do início da carreira são do Acervo Arquivo Nacional " +
    "(Fundo Correio da Manhã), em domínio público; as demais são de Rodrigo Propósito (CC BY-SA 2.0), " +
    "João Ximenes (CC BY 2.0) e Ricardo Stuckert/PR (CC BY 2.0).",

  notaDiscografia:
    "Discografia verificada item a item nas fontes acima: 47 álbuns de carreira, incluindo colaborações, trilhas de teatro, cinema e balé, infantis, ao vivo, discos em italiano e espanhol e o EP “Terra”. " +
    "Coletâneas, compactos (como “Milton & Chico”, de 1977, e “Apesar de Você”, de 1970), DVDs, participações avulsas em discos de terceiros (mais de 400, segundo o IMMuB) e reedições não foram somados — é o caso de “Chico Buarque Ao Vivo – Paris” (2004), relançamento do registro do Zénith de 1990, com o mesmo repertório. " +
    "Onde as fontes divergem no ano, ele aparece como intervalo ou é explicado aqui: “Chico Buarque de Hollanda na Itália” é datado de 1968 pelo IMMuB e de 1969 por outras fontes; “Chico Buarque de Mangueira” saiu no fim de 1997, para o Carnaval de 1998; a trilha do filme “Ópera do Malandro” saiu em LP em 1985, e o filme estreou em 1986; o disco “Morro Dois Irmãos” saiu em LP em 1989 e em CD em 1990. " +
    "Álbuns marcados com “faixas completas” têm a lista integral verificada; nos demais, são exibidas apenas as faixas de destaque verificadas."
};
