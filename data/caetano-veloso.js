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
  slug: "caetano-veloso",
  nome: "Caetano Veloso",
  nomeCompleto: "Caetano Emanuel Viana Telles Veloso",
  titulo: "O poeta da Tropicália",
  frase: "Caminhando contra o vento, sem lenço, sem documento — “Alegria, Alegria” (1967)",
  nascimento: "7 de agosto de 1942 · Santo Amaro, BA",
  intro:
    "Cantor, compositor, violonista e escritor. De Santo Amaro, no Recôncavo Baiano, para o centro da cultura brasileira: " +
    "líder, ao lado de Gilberto Gil, da Tropicália, preso e exilado pela ditadura, autor de “Alegria, Alegria”, “Sampa”, " +
    "“O Leãozinho” e “Oração ao Tempo”, vencedor de Grammys e ainda em turnê aos 80 anos, ao lado da irmã Maria Bethânia.",

  /* Foto principal e fotos da trajetória: somente imagens de licença livre
     do Wikimedia Commons, com autor, licença e página do arquivo creditados
     na legenda. Estrutura reutilizável para os próximos cantores. */
  trajetoriaIntro:
    "De Santo Amaro à Tropicália, do exílio em Londres à consagração mundial: os fatos principais de cada fase, pesquisados no site oficial, no Dicionário Cravo Albin, no IMMuB, na Enciclopédia Itaú Cultural e em outras fontes citadas ao final da página.",

  fotoPrincipal: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Caetano_Veloso_%28cropped%29.jpg/960px-Caetano_Veloso_%28cropped%29.jpg",
    alt: "Caetano Veloso se apresentando no festival Cantares, na Cidade do México, em 2019",
    legenda: "Caetano Veloso no festival Cantares, Cidade Universitária, Cidade do México, 27 de julho de 2019.",
    credito: "Secretaría de Cultura Ciudad de México",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/deed.pt_BR",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Caetano_Veloso_(cropped).jpg"
  },

  numeros: [
    { valor: "1942", rotulo: "nascimento, em Santo Amaro (BA)" },
    { valor: "1967", rotulo: "“Alegria, Alegria” e o nascimento da Tropicália" },
    { valor: "57", rotulo: "álbuns e projetos listados nesta página" },
    { valor: "3", rotulo: "Grammy Awards (2000, 2001 e 2026)" },
    { valor: "12", rotulo: "vitórias no Grammy Latino, segundo a Academia Latina" }
  ],

  /* Linha do tempo por década. Fontes citadas ao final da página. */
  linhaDoTempo: [
    {
      periodo: "1942 – 1959",
      titulo: "Infância em Santo Amaro e a casa de Dona Canô",
      texto:
        "Caetano Emanuel Viana Telles Veloso nasce em 7 de agosto de 1942 em Santo Amaro (então Santo Amaro da Purificação), no Recôncavo Baiano, o quinto dos sete filhos de José Teles Velloso, o “Seu Zezinho”, funcionário dos Correios, e de Claudionor Viana Teles Velloso, a Dona Canô (1907–2012) — a grafia do sobrenome varia entre as fontes (Teles/Telles, Veloso/Velloso). " +
        "Na casa da Rua Conselheiro Saraiva, a música chegava pelo rádio e pela voz da mãe, que lhe ensinava o cancioneiro brasileiro dos anos 1930 e 1940; segundo a Discografia Brasileira, ele aprendeu com Dona Canô canções como “Cabelos brancos” e “Juramento falso”. " +
        "Aos quatro anos, apaixonado por uma canção que ouvia no rádio, sugeriu o nome da irmã caçula que nascia em 1946: Maria Bethânia, tirado do samba-canção “Maria Betânia”, sucesso de Nelson Gonçalves. " +
        "Desde pequeno mostrou interesse por pintura, literatura e cinema. Adolescente, muda-se para Salvador, onde aprende violão, escreve crítica de cinema no Diário de Notícias (1960–1962) e conhece o círculo que mudaria a música brasileira: Gilberto Gil, Gal Costa, Tom Zé e a própria Bethânia."
    },
    {
      periodo: "Anos 1960",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Caetano_Veloso_no_III_Festival_da_M%C3%BAsica_Popular.jpg/960px-Caetano_Veloso_no_III_Festival_da_M%C3%BAsica_Popular.jpg",
        alt: "Caetano Veloso cantando no III Festival da Música Popular Brasileira, da TV Record, em 1967",
        legenda: "No III Festival da Música Popular Brasileira, TV Record, 21 de outubro de 1967 — a noite de “Alegria, Alegria”.",
        credito: "Arquivo Nacional / Fundo Correio da Manhã (fotógrafo desconhecido)",
        licenca: "domínio público",
        licencaUrl: "https://commons.wikimedia.org/wiki/File:Caetano_Veloso_no_III_Festival_da_M%C3%BAsica_Popular.jpg",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Caetano_Veloso_no_III_Festival_da_M%C3%BAsica_Popular.jpg"
      },
      titulo: "Festivais, Tropicália, prisão e exílio",
      texto:
        "Em junho de 1964, na inauguração do Teatro Vila Velha, em Salvador, dirige e canta no show “Nós, por exemplo”, ao lado de Gil, Bethânia, Gal e Tom Zé. Em 1965 abandona a faculdade e segue para o Rio acompanhando Bethânia, chamada para substituir Nara Leão no show “Opinião”; grava o primeiro compacto (“Samba em paz” / “Cavaleiro”). " +
        "Em 1967 lança, com Gal Costa, o LP “Domingo”, ainda sob a sombra da bossa nova — e, em outubro, sacode o III Festival da TV Record com “Alegria, Alegria”, acompanhado pelas guitarras elétricas dos argentinos Beat Boys; Gil, no mesmo festival, apresenta “Domingo no parque” com Os Mutantes. É o marco inicial da Tropicália. " +
        "Em 1968 saem o primeiro LP solo, “Caetano Veloso” (com “Tropicália” e “Alegria, Alegria”, arranjos de Rogério Duprat), e o disco-manifesto coletivo “Tropicália ou Panis et Circencis”, com Gil, Gal, Tom Zé, Nara Leão e Os Mutantes. No Festival Internacional da Canção, “É proibido proibir” provoca vaia e o discurso histórico contra o júri e a plateia. " +
        "Poucos dias depois do AI-5, em 27 de dezembro de 1968, Caetano e Gil são presos pelo regime militar, sem acusação formal; ficam detidos até fevereiro de 1969 e depois confinados em Salvador. Em julho de 1969, após os shows de despedida que virariam o disco “Barra 69”, partem para o exílio em Londres, onde Caetano gravaria os discos de 1971 e “Transa” (1972)."
    },
    {
      periodo: "Anos 1970",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Caetano_Veloso%2C_Fundo_Correio_da_Manh%C3%A3.tif/lossy-page1-960px-Caetano_Veloso%2C_Fundo_Correio_da_Manh%C3%A3.tif.jpg",
        alt: "Retrato de Caetano Veloso jovem, em fotografia de imprensa de 1972",
        legenda: "Caetano Veloso em 1972, ano do retorno do exílio e do lançamento de “Transa”.",
        credito: "Arquivo Nacional / Fundo Correio da Manhã (fotógrafo desconhecido)",
        licenca: "domínio público",
        licencaUrl: "https://commons.wikimedia.org/wiki/File:Caetano_Veloso,_Fundo_Correio_da_Manh%C3%A3.tif",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Caetano_Veloso,_Fundo_Correio_da_Manh%C3%A3.tif"
      },
      titulo: "Retorno, Doces Bárbaros e a consagração popular",
      texto:
        "De Londres vêm o melancólico “Caetano Veloso” (1971), quase todo em inglês, com “London, London” e “Maria Bethânia”, e “Transa” (1972), gravado com Jards Macalé e lançado no retorno ao Brasil, em janeiro de 1972 — disco de “You Don’t Know Me”, “Nine Out of Ten” e “Triste Bahia”, que viraria um dos mais reverenciados da carreira. " +
        "Seguem-se o experimental “Araçá Azul” (1973), a parceria ao vivo com Chico Buarque (1972) e, em 1975, os gêmeos “Jóia” e “Qualquer Coisa”, nascidos das mesmas sessões. " +
        "Em 1976, Caetano, Gil, Gal e Bethânia formam os Doces Bárbaros: turnê pelo país, disco duplo ao vivo e filme. Depois de uma temporada na Nigéria com Gil, lança “Bicho” (1977), dançante e africano, com “Odara”, “Tigresa” e “O Leãozinho” — homenagem ao baixista Dadi Carvalho, dos Novos Baianos. " +
        "Com A Outra Banda da Terra, grava “Muito (Dentro da Estrela Azulada)” (1978), de “Sampa” e “Terra”, e “Cinema Transcendental” (1979), de “Lua de São Jorge”, “Oração ao Tempo”, “Beleza Pura”, “Menino do Rio” e “Cajuína”. O cinema, paixão antiga, atravessa a obra: compõe para filmes desde os anos 1960 e o título de 1979 sai do verso de “Trilhos Urbanos”."
    },
    {
      periodo: "Anos 1980",
      titulo: "Rock brasileiro, Velô e o verbo “caetanear”",
      texto:
        "Na década de 1980, Caetano dialoga com o rock brasileiro que ele ajudara a inspirar e colhe uma sequência de discos de ouro: “Outras Palavras” (1981), de “Lua e Estrela” e “Rapte-me Camaleoa”; “Cores, Nomes” (1982), de “Queixa”, “Trem das Cores”, “Um Canto de Afoxé para o Bloco do Ilê” e “Sina”, de Djavan — canção que popularizou o verbo “caetanear”, depois título da coletânea “Caetanear” (1985); e “Uns” (1983), de “Você É Linda” e “Eclipse Oculto”, último com A Outra Banda da Terra. " +
        "Em 1981 participa de “Brasil”, disco de João Gilberto com Gil e Bethânia. “Velô” (1984) endurece o som com banda nova: “Podres Poderes”, “O Quereres”, “Língua” (com Elza Soares) e “Shy Moon” (com Ritchie). " +
        "Em 1986, apresenta com Chico Buarque o programa “Chico & Caetano”, na TV Globo, dirige o filme “O Cinema Falado” e lança o ao vivo voz-e-violão “Totalmente Demais”, que vendeu centenas de milhares de cópias. Fecha a década com “Caetano” (1987), de “O Ciúme”, e “Estrangeiro” (1989), produzido em Nova York por Arto Lindsay e Peter Scherer, com Marc Ribot, Bill Frisell, Carlinhos Brown e Naná Vasconcelos."
    },
    {
      periodo: "Anos 1990",
      titulo: "Circuladô, Fina Estampa, “Livro” e o Grammy",
      texto:
        "“Circuladô” (1991), produzido por Arto Lindsay e com arranjos de Ryuichi Sakamoto, traz “Fora da Ordem”, “Itapuã”, “Boas Vindas” (com Gil) e a faixa-título sobre poema de Haroldo de Campos; o show vira “Circuladô Vivo” (1992). Em 1993, reencontra Gil em “Tropicália 2”, 25 anos depois do manifesto: “Haiti”, “Cinema Novo” e “Desde que o Samba É Samba”. " +
        "“Fina Estampa” (1994) mergulha no cancioneiro latino-americano em espanhol, e seu registro ao vivo sai em 1995. Assina trilhas como “O Quatrilho” (1995) e “Orfeu” (1999). " +
        "Em 1997 publica “Verdade Tropical”, memoir e ensaio sobre a bossa nova, a Tropicália, a prisão e o exílio, e lança o disco “Livro” (1997; edição internacional em 1998), com “Os Passistas”, “Manhatã”, “Não Enche” e “Na Baixa do Sapateiro”. " +
        "O ao vivo “Prenda Minha” (1998) explode com “Sozinho”, de Peninha, e vende cerca de um milhão de cópias. Em 2000, “Livro” vence o Grammy de Melhor Álbum de World Music e o Grammy Latino de Melhor Álbum de MPB."
    },
    {
      periodo: "Anos 2000",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Caetano_Veloso_em_Lisboa_2.jpg",
        alt: "Caetano Veloso cantando ao microfone no Coliseu de Lisboa, em 2007",
        legenda: "No Coliseu de Lisboa, 12 de outubro de 2007, na turnê do disco “Cê”.",
        credito: "José Goulão",
        licenca: "CC BY-SA 2.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/2.0/deed.pt_BR",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Caetano_Veloso_em_Lisboa_2.jpg"
      },
      titulo: "Noites do Norte, inglês, rock e a BandaCê",
      texto:
        "“Noites do Norte” (2000), inspirado em Joaquim Nabuco e na questão negra, traz “Zera a Reza” e “Sou Seu Sabiá” e vence o Grammy Latino de MPB. Em 2001, como produtor de “João Voz e Violão”, de João Gilberto, ganha seu segundo Grammy. " +
        "Reencontra o parceiro tropicalista Jorge Mautner em “Eu Não Peço Desculpa” (2002) e, em “A Foreign Sound” (2004), seu primeiro disco todo em inglês, relê standards americanos e “Come as You Are”, do Nirvana. A literatura segue paralela: “Letra Só” (2003) reúne suas letras e escritos. " +
        "Em 2006, aos 64 anos, monta uma banda de rock com músicos de outra geração — Pedro Sá, Ricardo Dias Gomes e Marcelo Callado, a BandaCê — e lança “Cê”, produzido por Moreno Veloso e Pedro Sá: “Outro”, “Minhas Lágrimas”, “Odeio”, “Não Me Arrependo”. O disco vence o Grammy Latino de Melhor Álbum de Cantor-Compositor. " +
        "Grava ao vivo com Roberto Carlos o repertório de Tom Jobim (2008) e fecha a década com “Zii e Zie” (2009), o “samba troncho” da BandaCê, também premiado no Grammy Latino."
    },
    {
      periodo: "Anos 2010 – hoje",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Caetano_Veloso_em_Belo_Horizonte%2C_2013.jpg/960px-Caetano_Veloso_em_Belo_Horizonte%2C_2013.jpg",
        alt: "Caetano Veloso se apresentando no Festival Natura Musical, em Belo Horizonte, em 2013",
        legenda: "Festival Natura Musical, Belo Horizonte, 4 de agosto de 2013, na turnê de “Abraçaço”.",
        credito: "Lunna Campos",
        licenca: "CC BY 2.0",
        licencaUrl: "https://creativecommons.org/licenses/by/2.0/deed.pt_BR",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Caetano_Veloso_em_Belo_Horizonte,_2013.jpg"
      },
      titulo: "Abraçaço, os filhos, “Meu Coco” e a turnê com Bethânia",
      texto:
        "“Abraçaço” (2012) fecha a trilogia com a BandaCê — “A Bossa Nova É Foda”, “Um Abraçaço”, “Um Comunista” —, é eleito o melhor disco brasileiro do ano pela Rolling Stone Brasil e vence o Grammy Latino de Cantor-Compositor; em 2012, Caetano é nomeado Pessoa do Ano pela Academia Latina da Gravação. " +
        "Depois dos ao vivo com Maria Gadú (2011), com Ivete e Gil (2012) e com Gil em “Dois Amigos, Um Século de Música” (2015), reúne os filhos Moreno, Zeca e Tom no show e disco “Ofertório” (2018), do qual “Todo Homem”, de Zeca, vira fenômeno. " +
        "“Meu Coco” (2021), primeiro disco de inéditas desde “Abraçaço”, escrito e gravado durante a pandemia, traz “Anjos Tronchos” e o dueto com Carminho em “Você-Você”; no mesmo ano, “Talvez”, com Tom Veloso, vence o Grammy Latino de Gravação do Ano. Em 2023 recebe o doutorado honoris causa da Universidade de Salamanca. " +
        "Em 2024, parte com Maria Bethânia para a turnê “Caetano & Bethânia”, que roda o Brasil e o exterior até 2025 e gera o álbum “Caetano e Bethânia Ao Vivo” (2025), com a inédita “Uma Baiana” e homenagens a Gal Costa em “Baby” e “Vaca Profana”. Em 1º de fevereiro de 2026, os irmãos vencem o Grammy de Melhor Álbum de Música Global — o terceiro de Caetano e o primeiro de Bethânia."
    }
  ],

  /* Vídeos verificados um a um via oEmbed do YouTube (disponíveis e incorporáveis). */
  videos: [
    { id: "WL8l8olaMmI", titulo: "Alegria, Alegria", canal: "CaetanoVelosoVEVO", nota: "A canção-manifesto de 1967, no canal oficial." },
    { id: "sckwNW_PKqA", titulo: "Sampa", canal: "Universal Music", nota: "O hino paulistano de “Muito” (1978), no canal da gravadora." },
    { id: "HQap2igIhxA", titulo: "Oração ao Tempo (ao vivo)", canal: "CaetanoVelosoVEVO", nota: "Registro do “Ofertório”, com os filhos Moreno, Zeca e Tom." },
    { id: "yjxriFArvMk", titulo: "Todo Homem — Zeca, Caetano, Moreno e Tom Veloso", canal: "CaetanoVelosoVEVO", nota: "A canção de Zeca Veloso que virou o hit do “Ofertório” (2018)." },
    { id: "22gCVzU9WUY", titulo: "Anjos Tronchos (clipe oficial)", canal: "CaetanoVelosoVEVO", nota: "Primeiro single de “Meu Coco” (2021), sobre tecnologia e algoritmos." },
    { id: "tjRsRKqBi7A", titulo: "Fé (ao vivo) — com Maria Bethânia", canal: "CaetanoVelosoVEVO", nota: "Da turnê “Caetano & Bethânia” (2024), releitura da canção de IZA." }
  ],

  /* Discografia verificada item a item nas fontes citadas ao final da página.
     Inclui álbuns de estúdio, colaborações, ao vivo, trilhas e coletâneas
     selecionadas. Participações avulsas, compactos e reedições não foram
     somados. "faixas" = lista completa verificada; "destaques" = faixas de
     destaque verificadas (não é a lista completa do álbum). */
  discografia: [
    { decada: "Anos 1960", albuns: [
      { ano: "1967", titulo: "Domingo", tipo: "Com Gal Costa", faixas: ["Coração Vagabundo","Onde Eu Nasci Passa um Rio","Avarandado","Um Dia","Domingo","Nenhuma Dor","Candeias","Remelexo","Minha Senhora","Quem Me Dera","Maria Joana","Zabelê"] },
      { ano: "1968", titulo: "Caetano Veloso", tipo: "Solo · estreia", faixas: ["Tropicália","Clarice","No Dia em que Eu Vim-me Embora","Alegria, Alegria","Onde Andarás","Anunciação","Superbacana","Paisagem Útil","Clara","Soy Loco por Ti, América","Ave Maria","Eles"] },
      { ano: "1968", titulo: "Tropicália ou Panis et Circencis", tipo: "Coletivo tropicalista, com Gil, Gal, Tom Zé, Nara Leão e Os Mutantes", faixas: ["Miserere Nóbis — Gilberto Gil e Os Mutantes","Coração Materno — Caetano Veloso","Panis et Circencis — Os Mutantes","Lindonéia — Nara Leão","Parque Industrial — Gil, Caetano, Gal e Os Mutantes","Geléia Geral — Gilberto Gil","Baby — Gal Costa e Caetano Veloso","Três Caravelas — Caetano Veloso e Gilberto Gil","Enquanto Seu Lobo Não Vem — Caetano, Gal e Rita Lee","Mamãe, Coragem — Gal Costa","Batmacumba — Gil, Caetano, Gal e Os Mutantes","Hino do Senhor do Bonfim — Caetano, Gil, Gal e Os Mutantes"] },
      { ano: "1969", titulo: "Caetano Veloso", tipo: "Solo · o “álbum branco”, gravado antes do exílio", destaques: ["Irene","Marinheiro Só","Atrás do Trio Elétrico","Charles, Anjo 45","Não Identificado"] }
    ]},
    { decada: "Anos 1970", albuns: [
      { ano: "1971", titulo: "Caetano Veloso", tipo: "Solo · gravado no exílio em Londres", destaques: ["London, London","Maria Bethânia"] },
      { ano: "1972", titulo: "Transa", tipo: "Solo · gravado em Londres", faixas: ["You Don’t Know Me","Nine Out of Ten","Triste Bahia","It’s a Long Way","Mora na Filosofia","Neolithic Man","Nostalgia (That’s What Rock’n Roll Is All About)"] },
      { ano: "1972", titulo: "Barra 69 – Caetano e Gil ao Vivo", tipo: "Ao vivo, com Gilberto Gil · show de despedida de 1969" },
      { ano: "1972", titulo: "Caetano e Chico Juntos e ao Vivo", tipo: "Ao vivo, com Chico Buarque", destaques: ["Esse Cara","Os Argonautas","Morena dos Olhos d’Água","Bárbara"] },
      { ano: "1973", titulo: "Araçá Azul", tipo: "Solo · experimental", destaques: ["Tu Me Acostumbraste","Gilberto Misterioso","Sugar Cane Fields Forever"] },
      { ano: "1974", titulo: "Temporada de Verão ao Vivo na Bahia", tipo: "Ao vivo, com Gilberto Gil e Gal Costa" },
      { ano: "1975", titulo: "Jóia", tipo: "Solo", destaques: ["Minha Mulher","Guá","Help","Na Asa do Vento","Lua, Lua, Lua, Lua","Canto do Povo de Algum Lugar"] },
      { ano: "1975", titulo: "Qualquer Coisa", tipo: "Solo · das mesmas sessões de “Jóia”" },
      { ano: "1976", titulo: "Doces Bárbaros ao Vivo", tipo: "Ao vivo, com Gil, Gal Costa e Maria Bethânia", destaques: ["Os Mais Doces Bárbaros","O Seu Amor"] },
      { ano: "1977", titulo: "Bicho", tipo: "Solo", faixas: ["Odara","Two Naira Fifty Kobo","Gente","Olha o Menino","Um Índio","A Grande Borboleta","Tigresa","O Leãozinho","Alguém Cantando"] },
      { ano: "1977", titulo: "Muitos Carnavais", tipo: "Coletânea de canções de carnaval" },
      { ano: "1978", titulo: "Muito (Dentro da Estrela Azulada)", tipo: "Solo, com A Outra Banda da Terra", destaques: ["Sampa","Terra"] },
      { ano: "1978", titulo: "Maria Bethânia e Caetano Veloso ao Vivo", tipo: "Ao vivo, com Maria Bethânia" },
      { ano: "1979", titulo: "Cinema Transcendental", tipo: "Solo, com A Outra Banda da Terra", faixas: ["Lua de São Jorge","Oração ao Tempo","Beleza Pura","Menino do Rio","Vampiro","Elegia","Trilhos Urbanos","Louco por Você","Cajuína","Aracaju","Badauê","Os Meninos Dançam"] }
    ]},
    { decada: "Anos 1980", albuns: [
      { ano: "1981", titulo: "Outras Palavras", tipo: "Solo", destaques: ["Outras Palavras","Lua e Estrela","Sim/Não","Rapte-me Camaleoa","Nu com a Minha Música"] },
      { ano: "1981", titulo: "Brasil", tipo: "Com João Gilberto, Gilberto Gil e Maria Bethânia", destaques: ["Aquarela do Brasil","Milagre"] },
      { ano: "1982", titulo: "Cores, Nomes", tipo: "Solo", destaques: ["Queixa","Ele Me Deu um Beijo na Boca","Trem das Cores","Um Canto de Afoxé para o Bloco do Ilê","Sina","Meu Bem, Meu Mal","Sonhos"] },
      { ano: "1983", titulo: "Uns", tipo: "Solo · último com A Outra Banda da Terra", destaques: ["Você É Linda","Eclipse Oculto","Salva Vida","É Hoje"] },
      { ano: "1984", titulo: "Velô", tipo: "Solo", faixas: ["Podres Poderes","Pulsar","Nine Out of Ten","O Homem Velho","Comeu","Vivendo em Paz","O Quereres","Grafitti","Sorvete","Shy Moon","Língua"] },
      { ano: "1985", titulo: "Caetanear", tipo: "Coletânea", destaques: ["Beleza Pura","Odara","Queixa","Você É Linda"] },
      { ano: "1986", titulo: "Totalmente Demais", tipo: "Ao vivo · voz e violão" },
      { ano: "1986", titulo: "Caetano Veloso", tipo: "Ao vivo · edição Nonesuch (EUA)", destaques: ["Trilhos Urbanos","O Homem Velho","Luz do Sol","O Leãozinho","Coração Vagabundo","Odara","Terra"] },
      { ano: "1987", titulo: "Caetano", tipo: "Solo", destaques: ["José","Noite de Hotel","Giulietta Masina","O Ciúme"] },
      { ano: "1989", titulo: "Estrangeiro", tipo: "Solo · produzido por Arto Lindsay e Peter Scherer", destaques: ["O Estrangeiro","Branquinha","Os Outros Românticos","Este Amor","Meia Lua Inteira","Genipapo Absoluto"] }
    ]},
    { decada: "Anos 1990", albuns: [
      { ano: "1991", titulo: "Circuladô", tipo: "Solo", faixas: ["Fora da Ordem","Circuladô de Fulô","Itapuã","Boas Vindas","Ela Ela","Santa Clara, Padroeira da Televisão","Baião da Penha","Neide Candolina","A Terceira Margem do Rio","O Cu do Mundo","Lindeza"] },
      { ano: "1992", titulo: "Circuladô Vivo", tipo: "Ao vivo", destaques: ["Sampa","Oceano","Jokerman","Você É Linda","Debaixo dos Caracóis dos Seus Cabelos","Os Mais Doces Bárbaros"] },
      { ano: "1993", titulo: "Tropicália 2", tipo: "Com Gilberto Gil", faixas: ["Haiti","Cinema Novo","Nossa Gente","Rap Popcreto","Wait Until Tomorrow","Tradição","As Coisas","Aboio","Dada","Cada Macaco no Seu Galho (Chô Chuá)","Baião Atemporal","Desde que o Samba É Samba"] },
      { ano: "1994", titulo: "Fina Estampa", tipo: "Solo · cancioneiro latino-americano", destaques: ["Rumba Azul","Pecado","Maria Bonita","Vuelvo al Sur"] },
      { ano: "1995", titulo: "Fina Estampa ao Vivo", tipo: "Ao vivo", destaques: ["O Samba e o Tango","Haiti","Vete de Mí","La Barca","Contigo en la Distancia","Itapuã"] },
      { ano: "1995", titulo: "O Quatrilho", tipo: "Trilha sonora do filme" },
      { ano: "1997", titulo: "Livro", tipo: "Solo · Grammy 2000", faixas: ["Os Passistas","Livros","Onde o Rio É Mais Baiano","Manhatã","Doideca","Você É Minha","Um Tom","How Beautiful Could a Being Be","O Navio Negreiro (excerto)","Não Enche","Minha Voz, Minha Vida","Alexandre","Na Baixa do Sapateiro","Pra Ninguém"] },
      { ano: "1998", titulo: "Prenda Minha", tipo: "Ao vivo", destaques: ["Sozinho","Eclipse Oculto","Linha do Equador","Terra"] },
      { ano: "1999", titulo: "Omaggio a Federico e Giulietta", tipo: "Ao vivo · homenagem a Fellini e Giulietta Masina" },
      { ano: "1999", titulo: "Orfeu", tipo: "Trilha sonora do filme de Cacá Diegues" }
    ]},
    { decada: "Anos 2000", albuns: [
      { ano: "2000", titulo: "Noites do Norte", tipo: "Solo", destaques: ["Zera a Reza","Noites do Norte","13 de Maio","Rock’n’Raul","Sou Seu Sabiá"] },
      { ano: "2001", titulo: "Noites do Norte ao Vivo", tipo: "Ao vivo" },
      { ano: "2002", titulo: "Eu Não Peço Desculpa", tipo: "Com Jorge Mautner", destaques: ["Feitiço","Cajuína"] },
      { ano: "2004", titulo: "A Foreign Sound", tipo: "Solo · standards em inglês", destaques: ["Carioca","So in Love","I Only Have Eyes for You","Nature Boy","Come as You Are","Feelings","Love Me Tender","Something Good"] },
      { ano: "2005", titulo: "Onqotô", tipo: "Trilha do espetáculo do Grupo Corpo" },
      { ano: "2006", titulo: "Cê", tipo: "Solo, com a BandaCê", faixas: ["Outro","Minhas Lágrimas","Rocks","Deusa Urbana","Waly Salomão","Não Me Arrependo","Musa Híbrida","Odeio","Homem","Porquê?","Um Sonho","O Herói"] },
      { ano: "2007", titulo: "Multishow ao Vivo: Cê", tipo: "Ao vivo, com a BandaCê", destaques: ["Minhas Lágrimas","Nine Out of Ten","Homem","Odeio","Sampa","Não Me Arrependo","You Don’t Know Me"] },
      { ano: "2008", titulo: "Roberto Carlos e Caetano Veloso e a Música de Tom Jobim", tipo: "Ao vivo, com Roberto Carlos" },
      { ano: "2009", titulo: "Zii e Zie", tipo: "Solo, com a BandaCê", destaques: ["A Cor Amarela","Falso Leblon"] }
    ]},
    { decada: "Anos 2010", albuns: [
      { ano: "2011", titulo: "MTV ao Vivo: Zii e Zie", tipo: "Ao vivo, com a BandaCê" },
      { ano: "2011", titulo: "Multishow ao Vivo: Caetano e Maria Gadú", tipo: "Ao vivo, com Maria Gadú", destaques: ["O Leãozinho","O Quereres"] },
      { ano: "2012", titulo: "Ivete, Gil e Caetano", tipo: "Ao vivo, com Ivete Sangalo e Gilberto Gil" },
      { ano: "2012", titulo: "Abraçaço", tipo: "Solo, com a BandaCê", faixas: ["A Bossa Nova É Foda","Um Abraçaço","Estou Triste","O Império da Lei","Quero Ser Justo","Um Comunista","Funk Melódico","Vinco","Quando o Galo Cantou","Parabéns","Gayana"] },
      { ano: "2014", titulo: "Multishow ao Vivo: Abraçaço", tipo: "Ao vivo, com a BandaCê", destaques: ["A Bossa Nova É Foda","Um Abraçaço","Estou Triste","Funk Melódico","Alguém Cantando","A Luz de Tieta"] },
      { ano: "2015", titulo: "Dois Amigos, Um Século de Música", tipo: "Ao vivo, com Gilberto Gil", destaques: ["Back in Bahia","Coração Vagabundo","Tropicália","Sampa","Terra","Nine Out of Ten","Desde que o Samba É Samba"] },
      { ano: "2018", titulo: "Ofertório", tipo: "Ao vivo, com os filhos Moreno, Zeca e Tom Veloso", destaques: ["Alegria, Alegria","O Seu Amor","Todo Homem","O Leãozinho","Oração ao Tempo","Alguém Cantando"] }
    ]},
    { decada: "Anos 2020", albuns: [
      { ano: "2020", titulo: "Caetano Veloso & Ivan Sacerdote", tipo: "Com Ivan Sacerdote" },
      { ano: "2021", titulo: "Meu Coco", tipo: "Solo", faixas: ["Meu Coco","Ciclâmen do Líbano","Anjos Tronchos","Não Vou Deixar","Autoacalanto","Enzo Gabriel","GilGal","Cobre","Pardo","Você-Você","Sem Samba Não Dá","Noite de Cristal"] },
      { ano: "2025", titulo: "Caetano e Bethânia Ao Vivo", tipo: "Ao vivo, com Maria Bethânia · Grammy 2026", destaques: ["Alegria, Alegria","O Leãozinho","O Quereres","Fé","Reconvexo","Uma Baiana","Baby","Vaca Profana"] }
    ]}
  ],

  premios: [
    "Grammy de Melhor Álbum de World Music por “Livro” (2000)",
    "Grammy de Melhor Álbum de World Music como produtor de “João Voz e Violão”, de João Gilberto (2001)",
    "Grammy de Melhor Álbum de Música Global por “Caetano e Bethânia Ao Vivo”, com Maria Bethânia (2026)",
    "Grammy Latino de Melhor Álbum de MPB por “Livro” (2000), “Noites do Norte” (2001) e “Eu Não Peço Desculpa”, com Jorge Mautner (2003)",
    "Grammy Latino de Melhor Álbum de Cantor-Compositor por “Cê” (2007), “Zii e Zie” (2009) e “Abraçaço” (2013)",
    "Pessoa do Ano da Academia Latina da Gravação (2012)",
    "Grammy Latino de Melhor Canção Brasileira por “A Bossa Nova É Foda” (2014) e de Gravação do Ano por “Talvez”, com Tom Veloso (2021)",
    "Latin Grammy Hall of Fame pelo álbum “Caetano Veloso” (1968), incluído em 2001",
    "4º maior artista da música brasileira de todos os tempos e 8º maior voz, segundo a Rolling Stone Brasil",
    "Doutor honoris causa pela Universidade de Salamanca, Espanha (2023)"
  ],

  fontes: [
    { nome: "Site oficial de Caetano Veloso — discografia", url: "https://www.caetanoveloso.com.br/discografia/" },
    { nome: "Site oficial de Caetano Veloso", url: "https://www.caetanoveloso.com.br" },
    { nome: "Dicionário Cravo Albin da Música Popular Brasileira — Caetano Veloso", url: "https://dicionariompb.com.br/artista/caetano-veloso/" },
    { nome: "IMMuB — Instituto Memória Musical Brasileira", url: "https://immub.org/artista/caetano-veloso" },
    { nome: "Enciclopédia Itaú Cultural — Caetano Veloso", url: "https://enciclopedia.itaucultural.org.br/pessoa13935/caetano-veloso" },
    { nome: "Latin Grammy — Caetano Veloso (vitórias e indicações)", url: "https://www.latingrammy.com/en/artists/caetano-veloso-23182/" },
    { nome: "Wikipedia (pt) — Caetano Veloso", url: "https://pt.wikipedia.org/wiki/Caetano_Veloso" },
    { nome: "Wikipedia (pt) — Discografia de Caetano Veloso", url: "https://pt.wikipedia.org/wiki/Discografia_de_Caetano_Veloso" },
    { nome: "Discografia Brasileira (Discos do Brasil) — Caetano Veloso", url: "https://discografia.discosdobrasil.com.br/musico/476" },
    { nome: "Discogs — fichas de álbuns (listas de faixas)", url: "https://www.discogs.com/artist/23478" },
    { nome: "Wikimedia Commons — categoria Caetano Veloso (fotografias de licença livre)", url: "https://commons.wikimedia.org/wiki/Category:Caetano_Veloso" }
  ],

  notaFotos:
    "Fotografias: somente imagens de licença livre do Wikimedia Commons, creditadas em cada legenda " +
    "com autor, licença e link para a página do arquivo. A foto principal (Cidade do México, 2019) é da " +
    "Secretaría de Cultura Ciudad de México, CC BY 2.0; as de 1967 e 1972 são do Arquivo Nacional/Fundo " +
    "Correio da Manhã, em domínio público; a de Lisboa (2007) é de José Goulão, CC BY-SA 2.0; e a de " +
    "Belo Horizonte (2013) é de Lunna Campos, CC BY 2.0. Não foram encontradas, no Commons, fotos livres " +
    "adequadas das décadas de 1980 e 1990 para as respectivas fases.",

  notaDiscografia:
    "Discografia verificada item a item nas fontes acima: 57 álbuns e projetos, incluindo colaborações, ao vivo, trilhas e coletâneas selecionadas. " +
    "O IMMuB contabiliza 53 “discos de carreira”, além de coletâneas, projetos e centenas de participações em discos de terceiros, que não foram somadas; compactos e reedições também ficaram de fora. " +
    "Onde as fontes divergem no ano — casos de “Livro” (1997 no Brasil, 1998 no exterior), “Prenda Minha” (1998/1999) e “Fina Estampa ao Vivo” (1994/1995) — vale o lançamento brasileiro. " +
    "Álbuns marcados com “faixas completas” têm a lista integral verificada; nos demais, são exibidas apenas as faixas de destaque verificadas."
};
