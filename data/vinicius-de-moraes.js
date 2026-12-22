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
  slug: "vinicius-de-moraes",
  nome: "Vinicius de Moraes",
  nomeCompleto: "Marcus Vinícius da Cruz de Mello Moraes",
  titulo: "O poetinha",
  frase: "A vida é arte do encontro, embora haja tanto desencontro pela vida — “Samba da bênção”, com Baden Powell",
  nascimento: "19 de outubro de 1913 · Rio de Janeiro, RJ — 9 de julho de 1980",
  intro:
    "Poeta, dramaturgo, jornalista, diplomata, cantor e compositor. Do soneto à bossa nova, " +
    "dos afro-sambas com Baden Powell à dupla com Toquinho: Vinicius fez da palavra cantada " +
    "uma arte do encontro — com Tom Jobim criou “Garota de Ipanema” e “Chega de saudade”, " +
    "e deixou mais de 20 livros publicados em vida e um cancioneiro que o Brasil inteiro sabe de cor.",

  /* Foto principal e fotos da trajetória: somente imagens de licença livre
     do Wikimedia Commons, com autor, licença e página do arquivo creditados
     na legenda. Estrutura reutilizável para os próximos cantores. */
  trajetoriaIntro:
    "Do soneto à bossa nova, da diplomacia aos afro-sambas e à dupla com Toquinho: os fatos principais de cada fase, pesquisados no site oficial, no Dicionário Cravo Albin, no IMMuB, na Enciclopédia Itaú Cultural e em outras fontes citadas ao final da página.",

  fotoPrincipal: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Vinicius.jpg/1280px-Vinicius.jpg",
    alt: "Retrato de Vinicius de Moraes publicado em 1970",
    legenda: "Vinicius de Moraes, em retrato publicado pela revista argentina Gente y la actualidad em 5 de março de 1970.",
    credito: "Ricardo Alfieri",
    licenca: "domínio público",
    licencaUrl: "https://commons.wikimedia.org/wiki/File:Vinicius.jpg",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Vinicius.jpg"
  },

  numeros: [
    { valor: "1913", rotulo: "nascimento, na Gávea, Rio de Janeiro" },
    { valor: "20+", rotulo: "livros publicados em vida" },
    { valor: "≈120", rotulo: "canções com Toquinho" },
    { valor: "10 mil+", rotulo: "fonogramas como compositor no IMMuB" },
    { valor: "55", rotulo: "álbuns e projetos listados nesta página" }
  ],

  /* Linha do tempo por década/fases. Fontes citadas ao final da página. */
  linhaDoTempo: [
    {
      periodo: "1913 – 1929",
      titulo: "Infância na Gávea e Botafogo, o coro e os primeiros versos",
      texto:
        "Marcus Vinícius da Cruz de Mello Moraes nasce em 19 de outubro de 1913 na rua Lopes Quintas, na Gávea (atual Jardim Botânico), filho de Clodoaldo Pereira da Silva Moraes, funcionário da Prefeitura, poeta e violinista amador, e de Lydia Cruz de Moraes, pianista amadora. É o segundo de quatro filhos. " +
        "Em 1916 a família se muda para Botafogo, bairro de longa relação com os Moraes; ele estuda na Escola Primária Afrânio Peixoto e, a partir de 1924, no Colégio Santo Inácio, onde canta no coro da igreja e atua e canta nas peças infantis. " +
        "Com os irmãos Paulo e Haroldo Tapajós, amigos do Santo Inácio, forma um pequeno conjunto para festas particulares e compõe, em 1928, as primeiras canções: “Loura ou morena” (com Haroldo), gravada em 1932 pelos Irmãos Tapajós — primeiro registro seu como letrista — e “Canção da noite” (com Paulo). Em 1929 torna-se bacharel em letras pelo Santo Inácio."
    },
    {
      periodo: "Anos 1930 – 1940",
      titulo: "Poesia, Direito, Oxford e a diplomacia",
      texto:
        "Entra aos 17 anos para a Faculdade de Direito do Catete, onde Otávio de Faria se torna seu primeiro mentor intelectual, e se forma em Ciências Jurídicas e Sociais em 1933 — ano em que publica o primeiro livro, “O caminho para a distância”, após estrear como poeta na revista católica A Ordem, em 1932. " +
        "Seguem “Forma e exegese” (1935, Prêmio de Literatura Filipe d’Oliveira), “Ariana, a mulher” (1936) e “Novos poemas” (1938). Conhece Manuel Bandeira, que influenciaria decisivamente sua escrita, e convive com Murilo Mendes, Carlos Drummond de Andrade e Mário de Andrade. " +
        "Trabalha na Censura Cinematográfica Federal a partir de 1936 e, em 1938, ganha bolsa do Conselho Britânico para estudar literatura inglesa no Magdalen College, em Oxford; volta ao Brasil com a Segunda Guerra Mundial e passa a crítico de cinema do jornal A Manhã (1941). " +
        "A viagem pelo Norte e Nordeste com o escritor norte-americano Waldo Frank, em 1942, é apontada pelo próprio poeta como virada em seu pensamento político e em sua compreensão da sociedade brasileira. Publica “Cinco elegias” (1943), ingressa por concurso na carreira diplomática e assume em 1946 o primeiro posto, como vice-cônsul em Los Angeles, onde convive com o cinema de Orson Welles e lança “Poemas, sonetos e baladas” (1946), ilustrado por Carlos Leão. Em 1949, João Cabral de Melo Neto imprime em prensa própria a edição especial de “Pátria minha”."
    },
    {
      periodo: "Anos 1950",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Breno_Mello%2C_Vinicius_de_Morais_e_Marcel_Camus_na_estreia_de_%E2%80%9COrfeu_do_Carnaval%E2%80%9D_no_Pal%C3%A1cio_das_Laranjeiras.tiff/lossy-page1-1280px-Breno_Mello%2C_Vinicius_de_Morais_e_Marcel_Camus_na_estreia_de_%E2%80%9COrfeu_do_Carnaval%E2%80%9D_no_Pal%C3%A1cio_das_Laranjeiras.tiff.jpg",
        alt: "Breno Mello, Vinicius de Moraes e Marcel Camus na estreia de Orfeu do Carnaval, em 1959",
        legenda: "Breno Mello, Vinicius de Moraes e Marcel Camus na estreia de “Orfeu do Carnaval” no Palácio das Laranjeiras, 1959.",
        credito: "Acervo Arquivo Nacional (fotógrafo desconhecido)",
        licenca: "domínio público",
        licencaUrl: "https://commons.wikimedia.org/wiki/File:Breno_Mello,_Vinicius_de_Morais_e_Marcel_Camus_na_estreia_de_%E2%80%9COrfeu_do_Carnaval%E2%80%9D_no_Pal%C3%A1cio_das_Laranjeiras.tiff",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Breno_Mello,_Vinicius_de_Morais_e_Marcel_Camus_na_estreia_de_%E2%80%9COrfeu_do_Carnaval%E2%80%9D_no_Pal%C3%A1cio_das_Laranjeiras.tiff"
      },
      titulo: "Orfeu da Conceição, Tom Jobim e o nascimento da bossa nova",
      texto:
        "De volta ao Brasil, colabora como cronista diário do Última Hora e, em 1953, compõe com Antônio Maria seu primeiro samba, “Quando tu passas por mim”, gravado por Aracy de Almeida. Segue para Paris como segundo secretário da embaixada brasileira. " +
        "Em 1954 publica a “Antologia poética” e sua peça “Orfeu da Conceição” — o mito de Orfeu e Eurídice transposto para o carnaval carioca — é premiada no concurso de teatro do IV Centenário de São Paulo. " +
        "Na montagem de 1956, no Teatro Municipal do Rio, com cenário de Oscar Niemeyer, convida um jovem pianista apresentado por Lúcio Rangel para musicar o espetáculo: Antonio Carlos Jobim. Do encontro nascem “Se todos fossem iguais a você”, “Lamento no morro” e uma das parcerias mais fecundas da música popular mundial. " +
        "Transferido para a delegação junto à Unesco e depois para Montevidéu (1957–1960), vê a bossa nova nascer à distância: em 1958, Elizeth Cardoso lança “Canção do amor demais”, só com canções de Tom e Vinicius — entre elas a primeira gravação de “Chega de saudade”, com a batida nova do violão de João Gilberto. " +
        "Em 1959, “Orfeu negro”, adaptação de Marcel Camus com “A felicidade” e “O nosso amor”, ganha a Palma de Ouro em Cannes e o Oscar de melhor filme estrangeiro; João Gilberto consagra “Chega de saudade” e Lenita Bruno grava um LP inteiro da dupla. Vinicius publica ainda o “Livro de sonetos” (1957) e “Novos poemas II” (1959) e compõe com Tom a “Sinfonia da Alvorada” para a inauguração de Brasília."
    },
    {
      periodo: "Anos 1960",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Vin%C3%ADcius_de_Morais_e_Ronnie_Von_%281967%29.tif/lossy-page1-1280px-Vin%C3%ADcius_de_Morais_e_Ronnie_Von_%281967%29.tif.jpg",
        alt: "Vinicius de Moraes e Ronnie Von em fotografia de 1967",
        legenda: "Vinicius de Moraes e Ronnie Von, 1967 — o poeta entre gerações da música brasileira.",
        credito: "Acervo Arquivo Nacional (fotógrafo desconhecido)",
        licenca: "domínio público",
        licencaUrl: "https://commons.wikimedia.org/wiki/File:Vin%C3%ADcius_de_Morais_e_Ronnie_Von_(1967).tif",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Vin%C3%ADcius_de_Morais_e_Ronnie_Von_(1967).tif"
      },
      titulo: "Afro-sambas, festivais e o afastamento do Itamaraty",
      texto:
        "Retorna definitivamente ao Brasil em 1960 e estreia como cantor em disco na coletânea “Bossa nova mesmo”, cantando “Pela luz dos olhos teus”. Inicia parcerias com Carlos Lyra (“Você e eu”, “Coisa mais linda”, “Minha namorada”, “Marcha da quarta-feira de cinzas”) e, em 1962, com Baden Powell, de quem nasceriam “Berimbau”, “Samba em prelúdio”, “Apelo” e “Samba da bênção”. " +
        "Em agosto de 1962, o show “Encontro”, na boate Au Bon Gourmet, reúne Vinicius, Tom Jobim, João Gilberto e Os Cariocas e lança “Garota de Ipanema”, “Insensatez”, “Ela é carioca” e “Só danço samba”; na mesma casa, “Pobre menina rica”, com Carlos Lyra, lança Nara Leão. Compõe ainda com Pixinguinha a trilha de “Sol sobre a lama” e grava o primeiro LP como cantor, ao lado de Odete Lara (1963). " +
        "Após o golpe militar de 1964, volta ao jornalismo e faz temporada histórica com Dorival Caymmi e o Quarteto em Cy na boate Zum Zum. Em 1965, vence o I Festival Nacional de Música Popular Brasileira da TV Excelsior com “Arrastão” (com Edu Lobo, na voz de Elis Regina) e fica em segundo com “Valsa do amor que não vem” (com Baden Powell, com Elizeth Cardoso). " +
        "Em 1966 lança “Os afro-sambas”, com Baden Powell e o Quarteto em Cy — “Canto de Ossanha”, “Canto de Xangô”, “Canto de Iemanjá” — fusão de samba com instrumentos e cantos do candomblé e da umbanda; no mesmo ano, descobre em Cannes que “Samba da bênção” fora usada sem crédito na trilha de “Um homem e uma mulher”, de Claude Lelouch. Publica “Para uma menina com uma flor” (1966) e a “Obra poética” (1968). " +
        "No fim de 1968, após 26 anos de serviço, é aposentado compulsoriamente do Itamaraty no contexto do AI-5 — episódio que o magoou profundamente. Estava em Portugal, em shows com Chico Buarque e Nara Leão; em 1969, grava na Itália com Sergio Endrigo e Giuseppe Ungaretti “La vita, amico, è l’arte dell’incontro” e começa a compor com um jovem violonista chamado Toquinho."
    },
    {
      periodo: "Anos 1970",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Vinicius_de_Moraes_e_Toquinho%2C_1973.jpg/1280px-Vinicius_de_Moraes_e_Toquinho%2C_1973.jpg",
        alt: "Vinicius de Moraes e Toquinho se apresentando juntos em 1973, em fotografia em preto e branco",
        legenda: "Vinicius de Moraes e Toquinho, agosto de 1973 — a dupla que compôs cerca de 120 canções.",
        credito: "Acervo Arquivo Nacional (fotógrafo desconhecido)",
        licenca: "domínio público",
        licencaUrl: "https://commons.wikimedia.org/wiki/File:Vinicius_de_Moraes_e_Toquinho,_1973.jpg",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Vinicius_de_Moraes_e_Toquinho,_1973.jpg"
      },
      titulo: "A dupla com Toquinho: La Fusa, Itapuã e o Canecão",
      texto:
        "Em 1970, convida Toquinho para acompanhá-lo e a Maria Creuza numa temporada na boate La Fusa, em Buenos Aires: nasce a dupla Toquinho & Vinicius, que faria cerca de 120 canções e mais de mil shows em 11 anos. A primeira parceria é “Como dizia o poeta”; em 1971, o álbum homônimo traz “Tarde em Itapoã”, “Mais um adeus” e “A tonga da mironga do kabuletê”, e a dupla cria o Circuito Universitário, levando a música brasileira às universidades do país. " +
        "Muda-se para Itapuã, na Bahia, grava em Mar del Plata com Maria Bethânia, na Itália o “Per vivere un grande amore” e, com Marília Medalha, “Encontro e desencontro” (1972). Com Chico Buarque, assina “Gente humilde” sobre um antigo choro de Garoto. " +
        "Compõe com Toquinho as trilhas das novelas “Nossa filha Gabriela” (1972), “O bem-amado” (1973) e “Fogo sobre terra” (1974), grava com Clara Nunes o show “O poeta, a moça e o violão”, com Ornella Vanoni na Itália (1976) e com Edu Lobo a trilha do musical “Deus lhe pague” (1976). " +
        "Em 1977, divide o palco do Canecão com Tom Jobim, Toquinho e Miúcha numa temporada de sete a oito meses — as fontes divergem — registrada no LP ao vivo da Som Livre. Lança ainda a “Antologia poética” declamada por ele mesmo (1977) e celebra “10 anos de Toquinho e Vinicius” (1978/1979). " +
        "Em 1979, lê “Operário em construção” numa assembleia no Sindicato dos Metalúrgicos de São Bernardo, a convite do então líder sindical Luiz Inácio Lula da Silva, e sofre um derrame cerebral num voo de volta da Europa."
    },
    {
      periodo: "1980 – legado",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Vinicius_de_MoraesItapoan.jpg/1280px-Vinicius_de_MoraesItapoan.jpg",
        alt: "Escultura de Vinicius de Moraes em Itapuã, Salvador",
        legenda: "Escultura de Vinicius de Moraes em Itapuã, Salvador, do escultor Juarez Paraíso — a praia de “Tarde em Itapoã”.",
        credito: "Magafuzula",
        licenca: "CC BY-SA 3.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.pt_BR",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Vinicius_de_MoraesItapoan.jpg"
      },
      titulo: "A arca de Noé, a morte e a permanência",
      texto:
        "Seu último trabalho é a versão musical dos poemas infantis de “A arca de Noé”: o álbum de 1980, com Chico Buarque, Milton Nascimento, Elis Regina, MPB4 e outros, gera um especial de TV vencedor do prêmio Emmy em 1981, e o volume 2 sai postumamente. " +
        "Vinicius morre de edema pulmonar na madrugada de 9 de julho de 1980, em casa, na Gávea, aos 66 anos, depois de passar o dia anterior com Toquinho planejando os detalhes de “A arca de Noé 2”. É sepultado no Cemitério de São João Batista, no Rio. O último disco da dupla, “Um pouco de ilusão”, sai ainda em 1980. " +
        "O legado não parou: o acervo pessoal, doado pela família à Fundação Casa de Rui Barbosa, soma cerca de 11 mil documentos e pode ser consultado no Acervo Digital Vinicius de Moraes; em 2005, a gravação de “The Girl from Ipanema” por Astrud Gilberto, Tom Jobim, João Gilberto e Stan Getz foi escolhida pela Biblioteca do Congresso americano entre as grandes obras musicais; em 2010, a Lei nº 12.265 o promoveu postumamente a ministro de primeira classe do Itamaraty, o equivalente a embaixador; em 2013, o centenário foi celebrado com caixa de 19 álbuns reeditados; e em 2016 o mascote dos Jogos Olímpicos do Rio foi batizado Vinícius em sua homenagem. " +
        "Em 2020, o verso “a vida é a arte do encontro, embora haja tanto desencontro na vida”, do “Samba da bênção”, foi citado pelo papa Francisco na encíclica Fratelli Tutti — o poetinha, outra vez, em toda parte."
    }
  ],

  /* Vídeos verificados um a um via oEmbed do YouTube (disponíveis e incorporáveis). */
  videos: [
    { id: "ELVTIPg81lI", titulo: "Canto de Ossanha — com Baden Powell ao violão", canal: "VINICIUS DE MORAES (canal oficial)", nota: "Registro do afro-samba de 1966 no canal oficial do poeta." },
    { id: "NQKIVYlBKdc", titulo: "Canto de Ossanha — Baden Powell e Vinicius de Moraes", canal: "Baden Powell - Topic", nota: "Áudio oficial de “Os afro-sambas” (1966), via Universal Music." },
    { id: "8mcsaEqrbfU", titulo: "Garota de Ipanema — Tom Jobim", canal: "Biscoito Fino", nota: "A canção de Tom e Vinicius em registro inédito de Tom Jobim." },
    { id: "3voD1QspmRI", titulo: "Insensatez — Toquinho e Vinicius de Moraes", canal: "Toquinho - Topic", nota: "Do álbum “O poeta e o violão” (1975), via Som Livre." },
    { id: "-OuyxJz9BFg", titulo: "Tarde em Itapoã — Maria Bethânia, Vinicius e Toquinho", canal: "Maria Bethania - Topic", nota: "O clássico da dupla com Toquinho, via Biscoito Fino." }
  ],

  /* Discografia verificada item a item nas fontes citadas ao final da página.
     Inclui álbuns como intérprete, discos de composições suas gravados por
     parceiros, trilhas, infantis, ao vivo, versões estrangeiras, coletâneas
     póstumas e, ao final, as obras literárias/teatrais. Participações avulsas
     e reedições não foram somadas. "faixas" = lista completa verificada;
     "destaques" = faixas de destaque verificadas (não é a lista completa). */
  discografia: [
    { decada: "Anos 1950", albuns: [
      { ano: "1956", titulo: "Orfeu da Conceição", tipo: "Trilha da peça, com Tom Jobim, Roberto Paiva e Luiz Bonfá", faixas: ["Overture","Monólogo de Orfeu","Um Nome de Mulher","Se Todos Fossem Iguais a Você","Mulher, Sempre Mulher","Eu e o Meu Amor","Lamento no Morro"] },
      { ano: "1957", titulo: "Poesias Vol. II", tipo: "Poemas declamados, com Paulo Mendes Campos" },
      { ano: "1958", titulo: "Canção do Amor Demais", tipo: "Elizeth Cardoso canta Tom Jobim e Vinicius · marco da bossa nova", faixas: ["Chega de Saudade","Serenata do Adeus","As Praias Desertas","Caminho de Pedra","Luciana","Janelas Abertas","Eu Não Existo sem Você","Outra Vez","Medo de Amar","Estrada Branca","Vida Bela","Modinha","Canção do Amor Demais"] },
      { ano: "1959", titulo: "Por Toda Minha Vida", tipo: "Lenita Bruno canta Tom Jobim e Vinicius" },
      { ano: "1959", titulo: "Orfeu Negro", tipo: "Trilha do filme de Marcel Camus", destaques: ["A Felicidade","O Nosso Amor"] }
    ]},
    { decada: "Anos 1960", albuns: [
      { ano: "1960", titulo: "Bossa Nova Mesmo", tipo: "Coletânea · estreia de Vinicius como cantor em disco", destaques: ["Pela Luz dos Olhos Teus"] },
      { ano: "1960/1961", titulo: "Brasília, Sinfonia da Alvorada", tipo: "Com Tom Jobim · para a inauguração de Brasília", faixas: ["O Planalto Deserto","O Homem","A Chegada dos Candangos","O Trabalho e a Construção","Coral"] },
      { ano: "1963", titulo: "Vinicius & Odette Lara", tipo: "Com Odete Lara · canções com Baden Powell", faixas: ["Berimbau","Só por Amor","Deixa","Seja Feliz","Mulher Carioca","Samba em Prelúdio","Labareda","Hoje Só","O Astronauta","Deve Ser Amor","Samba da Bênção","Além do Amor"] },
      { ano: "1963", titulo: "Elizeth Interpreta Vinicius", tipo: "Elizeth Cardoso canta Vinicius com Baden Powell, Moacir Santos, Vadico e Nilo Queiroz" },
      { ano: "1964/1966", titulo: "Vinicius e Caymmi no Zum Zum", tipo: "Ao vivo com Dorival Caymmi, Quarteto em Cy e Oscar Castro Neves", destaques: ["Tem Dó de Mim","Broto Maroto","Minha Namorada","Das Rosas","Saudade da Bahia","Suíte dos Pescadores","O Dia da Criação","Adalgisa","Aruanda","Formosa"] },
      { ano: "1965/1966", titulo: "De Vinicius e Baden Especialmente para Ciro Monteiro", tipo: "Ciro Monteiro canta Vinicius e Baden Powell", destaques: ["Para Fazer um Bom Café","Linda Baiana","Deixa","Amei Tanto","O Astronauta","Garota Porogodons","Formosa","Alô, João","Toma Meu Coração","Tempo Feliz"] },
      { ano: "1966", titulo: "Os Afro-Sambas de Baden e Vinicius", tipo: "Com Baden Powell e Quarteto em Cy", faixas: ["Canto de Ossanha","Canto de Xangô","Bocochê","Canto de Iemanjá","Tempo de Amor (Samba do Veloso)","Canto do Caboclo Pedra Preta","Tristeza e Solidão","Lamento de Exu"] },
      { ano: "1966", titulo: "Vinicius: Poesia e Canção Vol. I", tipo: "Poesia e canção · vários intérpretes", destaques: ["A Bênção, Antônio Carlos Jobim","A Bênção, Ary Barroso","A Bênção, Baden"] },
      { ano: "1966", titulo: "Vinicius: Poesia e Canção Vol. II", tipo: "Poesia e canção · vários intérpretes", destaques: ["Zambi","Pedro, Meu Filho","Sem Mais Adeus","Soneto de Fidelidade","Minha Namorada","Valsa de Eurídice","Monólogo de Orfeu"] },
      { ano: "1967", titulo: "Vinicius", tipo: "Solo · repertório quase todo com Baden Powell", faixas: ["Berimbau","Deixa","Mulher Carioca","O Astronauta","Samba da Bênção","Broto Maroto","Labareda","Samba em Prelúdio","Minha Namorada","Formosa"] },
      { ano: "1967", titulo: "Garota de Ipanema", tipo: "Trilha do filme de Leon Hirszman" },
      { ano: "1969", titulo: "Vinicius em Portugal", tipo: "Recital ao vivo em Lisboa · poemas declamados", faixas: ["A Uma Mulher","A Volta da Mulher Morena","Soneto de Intimidade","Soneto a Katherine Mansfield","Ternura","O Falso Mendigo","O Desespero da Piedade","Quarto Soneto de Meditação","Cântico","Sob o Trópico de Câncer"] },
      { ano: "1969", titulo: "La vita, amico, è l’arte dell’incontro", tipo: "Com Sergio Endrigo e Giuseppe Ungaretti · Itália" }
    ]},
    { decada: "Anos 1970", albuns: [
      { ano: "1970", titulo: "Vinicius de Moraes en “La Fusa” con Maria Creuza y Toquinho", tipo: "Ao vivo em Buenos Aires, com Maria Creuza e Toquinho", faixas: ["Copa do Mundo","A Felicidade","Tomara","Que Maravilha","Lamento no Morro","Berimbau-Consolação","Irene","Canto de Ossanha","Garota de Ipanema","Samba em Prelúdio","Catendé","Valsa da Tunísia","Eu Sei Que Vou Te Amar","Minha Namorada","Se Todos Fossem Iguais a Você"] },
      { ano: "1970", titulo: "Amália/Vinicius", tipo: "Com Amália Rodrigues · gravado em Lisboa em 1968", faixas: ["Retrato de Amália","Defesa do Poeta","Havemos de Ir a Viana","Monólogo de Orfeu","Poema dos Olhos da Amada","Abandono","Formosinha de Elvas","O Objecto","O Dia da Criação","Fado para a Lua de Lisboa","Gaivota","Balada do Mangue","Saudades do Brasil em Portugal","Saudades do Brasil em Portugal (Amália)","Para Quê Chorar?","O Retrato do Poeta","Fado Português","Autogénese","Mensagem"] },
      { ano: "1971", titulo: "Como Dizia o Poeta… Música Nova", tipo: "Com Toquinho e Marília Medalha", faixas: ["Tarde em Itapoã","Como Dizia o Poeta","Tomara","Valsa para o Ausente","Samba de Gesse","A Tonga da Mironga do Kabuletê","A Bênção, Bahia","Mais um Adeus","A Vez do Dombe","O Grande Apelo","Samba da Rosa","Melancia e Coco Verde"] },
      { ano: "1971", titulo: "Toquinho e Vinicius", tipo: "Com Toquinho", faixas: ["Essa Menina","Maria Vai com as Outras","Testamento","O Poeta Aprendiz","Eu Não Tenho Nada a Ver com Isso","A Terra Prometida","Sei Lá (A Vida Tem Sempre Razão)","O Velho e a Flor","O Canto de Oxum","A Rosa Desfolhada","Morena Flor","A Flor da Noite","Blues para Emmett"] },
      { ano: "1971", titulo: "Vinicius + Bethania + Toquinho en La Fusa – Mar del Plata", tipo: "Ao vivo, com Maria Bethânia e Toquinho", destaques: ["A Tonga da Mironga do Kabuletê","Testamento","Tarde em Itapoã"] },
      { ano: "1971/1974", titulo: "Per vivere un grande amore", tipo: "Com Toquinho · edição italiana", faixas: ["Per vivere un grande amore","L’amore degli uomini (inizio)","L’apprendista poeta","L’amore degli uomini (continuazione)","Una casetta e una donna","L’amore degli uomini (continuazione)","Fiore della notte","La disperazione della pietà (frammento)","Bella Maria","La disperazione della pietà (frammento)","Il blues di Emmett","L’amore degli uomini (continuazione)","Io non sono mica nato ieri","L’amore degli uomini (continuazione)","La terra promessa","La disperazione della pietà (frammento finale)","Testamento"] },
      { ano: "1971/1972", titulo: "São Demais os Perigos desta Vida…", tipo: "Com Toquinho", faixas: ["Cotidiano nº 2","Tatamirô","São Demais os Perigos desta Vida…","Chorando pra Pixinguinha","Valsa para uma Menininha","Para Viver um Grande Amor","Menina das Duas Tranças","Regra Três","No Colo da Serra","Canto de Oxalufã"] },
      { ano: "1972", titulo: "Vinicius Canta “Nossa Filha Gabriela”", tipo: "Trilha da telenovela, com Toquinho", faixas: ["Sei Lá (A Vida Tem Sempre Razão)","Amor em Solidão","Ele e Ela","Modinha nº 1","O Céu É o Meu Chão","A Casa","A Casa","Valsa para uma Menininha","A Rosa Desfolhada","O Pato","Modinha nº 1","O Céu É o Meu Chão"] },
      { ano: "1972", titulo: "Eu Sei Que Vou Te Amar", tipo: "Com Maria Creuza e Toquinho · versão brasileira do show da La Fusa", faixas: ["Catendê","Se Todos Fossem Iguais a Você","A Felicidade","Que Maravilha","Por Causa de Você","Saudade da Bahia","Eu Sei Que Vou Te Amar","Minha Namorada","Samba em Prelúdio","Estrada do Sol","Chega de Saudade","Irene"] },
      { ano: "1972", titulo: "Marília/Vinicius — Encontro e Desencontro", tipo: "Marília Medalha canta parcerias com Vinicius", destaques: ["Se o Amor Pudesse","Mr. Toquinho","Moinho d’Água"] },
      { ano: "1973", titulo: "O Bem-Amado", tipo: "Trilha sonora da telenovela, com Toquinho", faixas: ["Paiol de Pólvora","Patota de Ipanema","Veja Você","Cotidiano nº 2 (Como Dizia o Chico)","O Bem-Amado","Meu Pai Oxalá","Se o Amor Quiser Voltar","Um Pouco Mais de Consideração","Quem És?","Se o Amor Quiser Voltar","No Colo da Serra"] },
      { ano: "1974", titulo: "Saravá, Vinicius!", tipo: "Ao vivo no TUCA, São Paulo, com Toquinho e Quarteto em Cy", destaques: ["Bachianinha nº 1","Asa Branca","Samba de Orly","Mesa de Bar","Samba pra Vinicius","Carta ao Tom 74"] },
      { ano: "1974", titulo: "Toquinho, Vinicius e Amigos", tipo: "Com Maria Bethânia, Cyro Monteiro, Maria Creuza, Sergio Endrigo e Chico Buarque", faixas: ["Apelo (com Soneto da Separação)","Que Martírio","Tomara","Poema degli occhi","Samba da Rosa","Você Errou","…E Se Esqueça de Mim","La casa","Viramundo","Lamento no Morro","Desencontro"] },
      { ano: "1974", titulo: "Vinicius & Toquinho", tipo: "Com Toquinho", faixas: ["Como É Duro Trabalhar","Samba da Volta","A Carta Que Não Foi Mandada","Triste Sertão","Carta ao Tom 74","Canto e Contraponto","Samba pra Vinicius","Sem Medo","Samba do Jato","As Cores de Abril","Tudo na Mais Santa Paz"] },
      { ano: "1974", titulo: "Fogo sobre Terra", tipo: "Trilha sonora da telenovela, com Toquinho", destaques: ["As Cores de Abril","Como É Duro Trabalhar"] },
      { ano: "1975", titulo: "O Poeta e o Violão", tipo: "Com Toquinho · gravado em Milão", destaques: ["Tristeza","Marcha da Quarta-Feira de Cinzas","Morena Flor","Chega de Saudade","Dora","Canto de Ossanha","Januária","Insensatez","Apelo","Garota de Ipanema","Nature Boy"] },
      { ano: "1975", titulo: "Vinicius/Toquinho", tipo: "Com Toquinho", faixas: ["Turbilhão","Onde Anda Você?","Um Homem Chamado Alfredo","Se Ela Quisesse","Acorde Solto no Ar","Conjugação da Ausente (poema)","Maresia","Choro de Nada","Meu Pranto Rolou","Choro Chorado para Paulinho Nogueira","Separação (poema)","As Razões do Coração","Adeus","O Filho Que Eu Quero Ter","Pedro, Meu Filho (texto)"] },
      { ano: "1976", titulo: "La voglia, la pazzia, l’incoscienza, l’allegria", tipo: "Com Ornella Vanoni e Toquinho · Itália", faixas: ["Senza paura (Sem Medo)","La rosa spogliata (A Rosa Desfolhada)","Samba della Rosa (Samba da Rosa)","Samba in preludio (Samba em Prelúdio)","Anema e core","La voglia la pazzia (Se Ela Quisesse)","Semaforo rosso (Sinal Fechado)","Assenza","Io so che ti amerò (Eu Sei Que Vou Te Amar)","Un altro addio (Mais um Adeus)","L’assente","Accendi una luna nel cielo (Acende uma Lua no Céu)","Samba per Vinicius (Samba pra Vinicius)"] },
      { ano: "1976", titulo: "Deus Lhe Pague", tipo: "Trilha do musical, com Edu Lobo" },
      { ano: "1977", titulo: "Antologia Poética", tipo: "Poemas declamados pelo próprio Vinicius", faixas: ["Desespero da Piedade","A Estrelinha Polar","Rosário","Quatro Sonetos de Meditação","Marina","Allegro","Epitáfio","Soneto de Separação","Mensagem à Poesia","Poema Enjoadinho","Balada da Praia do Vidigal","Soneto de Despedida","O Poeta e a Lua","Poema de Natal","Elegia na Morte de Clodoaldo Pereira da Silva Moraes","Poética I e II","A Hora Íntima","O Mais Que Perfeito","Soneto do Amor Total","O Poeta Aprendiz","O Mergulhador","Dialética","Balada da Moça do Miramar","Poema dos Olhos da Amada","Feijoada à Minha Moda","Soneto de Marta (La Flor Ilimitada)","O Haver"] },
      { ano: "1977", titulo: "Tom, Vinicius, Toquinho e Miúcha", tipo: "Ao vivo no Canecão, com Tom Jobim, Toquinho e Miúcha", faixas: ["Estamos Aí (Abertura)","Dia da Criação","Tarde em Itapuã","Gente Humilde","Carta ao Tom","Carta do Tom","Corcovado","Wave","Pela Luz dos Olhos Teus","Saia do Caminho","Samba pra Vinicius","Vai Levando","Água de Beber","Garota de Ipanema","Sei Lá (A Vida Tem Sempre Razão)","Minha Namorada","Chega de Saudade","Se Todos Fossem Iguais a Você","Estamos Aí (Final)"] },
      { ano: "1978/1979", titulo: "10 Anos de Toquinho e Vinicius", tipo: "Com Toquinho · regravações em pot-pourri", destaques: ["Tarde em Itapoã","Regra Três","Samba da Volta","Carta ao Tom 74","Como Dizia o Poeta","Mais um Adeus","As Cores de Abril","O Filho Que Eu Quero Ter"] }
    ]},
    { decada: "Anos 1980", albuns: [
      { ano: "1980", titulo: "Um Pouco de Ilusão", tipo: "Com Toquinho · último disco da dupla", faixas: ["Escravo da Alegria","Oi Lá!","Valsa do Bordel","Samba pra Endrigo","Minha Luz Apagou","Até Rolar pelo Chão","Por Que Será?","Golpe Errado","Caro Raul","Gilda","Amigos Meus"] },
      { ano: "1980", titulo: "Testamento…", tipo: "Coletânea" },
      { ano: "1980", titulo: "A Arca de Noé", tipo: "Infantil · vários intérpretes", faixas: ["A Arca de Noé — Chico Buarque e Milton Nascimento","O Pato — MPB4","A Corujinha — Elis Regina","A Foca — Alceu Valença","As Abelhas — Moraes Moreira","A Pulga — Bebel Gilberto","Aula de Piano — As Frenéticas","A Porta — Fábio Jr.","A Casa — Boca Livre","São Francisco — Ney Matogrosso","O Gato — Marina Lima","O Relógio — Walter Franco","Menininha — Toquinho","Final da Arca de Noé"] },
      { ano: "1980/1981", titulo: "A Arca de Noé 2", tipo: "Infantil · vários intérpretes · póstumo", faixas: ["Abertura — Dionísio Azevedo","O Leão — Fagner","O Pinguim — Toquinho","O Pintinho — As Frenéticas","A Cachorrinha — Tom Jobim e Elas","O Girassol — Jane Duboc","O Ar (O Vento) — Boca Livre","O Peru — Elba Ramalho","O Porquinho — Grande Otelo","A Galinha d’Angola — Ney Matogrosso","A Formiga — Clara Nunes","Os Bichinhos e o Homem — Céu da Boca","O Filho Que Eu Quero Ter — Paulinho da Viola"] },
      { ano: "1981", titulo: "Vinicius–Drummond", tipo: "Poemas de Vinicius e Carlos Drummond de Andrade declamados", destaques: ["Rosário","Soneto de Separação","Poética I e II","Soneto do Amor Total","No Meio do Caminho","José"] },
      { ano: "1988", titulo: "A Arte de Vinicius de Moraes", tipo: "Coletânea póstuma", destaques: ["Berimbau","Minha Namorada","Samba em Prelúdio","Carta ao Tom 74","Samba da Bênção","Pela Luz dos Olhos Teus","As Cores de Abril"] },
      { ano: "1988", titulo: "Convite para Ouvir Toquinho e Vinicius", tipo: "Coletânea póstuma", destaques: ["Tarde em Itapoã","Morena Flor","Regra Três","Como Dizia o Poeta","Testamento","Insensatez","Canto de Ossanha","Chega de Saudade","Garota de Ipanema"] },
      { ano: "1988", titulo: "O Grande Encontro de Maria Creuza, Toquinho e Vinicius de Moraes", tipo: "Gravações dos anos 1970 lançadas postumamente", faixas: ["Tarde em Itapoã","Soneto de Fidelidade / Eu Sei Que Vou Te Amar","Maria Vai com as Outras","Samba em Prelúdio","Para Viver um Grande Amor","Minha Namorada","Testamento","Morena Flor","Regra Três","A Tonga da Mironga do Kabuletê","Que Maravilha","No Colo da Serra","Você Abusou"] }
    ]},
    { decada: "Anos 1990 – 2010", albuns: [
      { ano: "1991", titulo: "Poeta, Moça e Violão", tipo: "Ao vivo em Salvador em 1973, com Clara Nunes e Toquinho · lançamento póstumo", faixas: ["Pátria Minha (poema)","O Poeta Aprendiz","Canção de Amor","Olhe Aqui, Mr. Buster (poema)","Lamentos","Mundo Melhor","Chorando pra Pixinguinha","Rancho das Namoradas","Valsa de Eurídice","A Felicidade","Garota de Ipanema","Marcha da Quarta-Feira de Cinzas","Berimbau","Consolação","Canto de Ossanha","Se Todos Fossem Iguais a Você","Como Dizia o Poeta","Veja Você","Regra Três","Cotidiano nº 2","Cotidiano nº 2 (versão)","Gente Humilde","Paiol de Pólvora","Clarice","Morena do Mar","Opção","Tributo aos Orixás","São Demais os Perigos desta Vida","Tatamirô","Tarde em Itapoã"] },
      { ano: "1993", titulo: "Vinicius — 80 Anos de Poesia", tipo: "Coletânea póstuma", faixas: ["Essa Menina","A Felicidade","Que Maravilha","Chorando pra Pixinguinha","Samba de Gesse","Melancia e Coco Verde","Que Martírio","Minha Namorada","A Vez do Dombe","O Poeta Aprendiz","Canto de Oxalufã","Lamento no Morro"] },
      { ano: "2001", titulo: "Lances de Vinicius nº 1", tipo: "Coletânea póstuma da caixa “Como dizia o poeta”", destaques: ["Pela Luz dos Olhos Teus","O Mergulhador","Receita de Mulher","Insensatez","Água de Beber"] },
      { ano: "2001", titulo: "Lances de Vinicius nº 2", tipo: "Coletânea póstuma da caixa “Como dizia o poeta”", destaques: ["Regra Três","Samba de Orly","Soneto de Separação","Pátria Minha"] },
      { ano: "2006", titulo: "Vinicius de Moraes & Amigos", tipo: "Caixa com 5 CDs e 70 canções · coletânea póstuma" },
      { ano: "2016", titulo: "O Melhor da Parceria — Toquinho & Vinicius", tipo: "Coletânea digital · 30 faixas de 1970–1975", destaques: ["Chega de Saudade","Morena Flor","Apelo","Regra Três","Sei Lá (A Vida Tem Sempre Razão)","Tatamirô","Tarde em Itapoã"] },
      { ano: "2015", titulo: "Um Encontro no Au Bon Gourmet", tipo: "Gravação de 1962 com Tom Jobim, João Gilberto e Os Cariocas · lançamento póstumo", destaques: ["Garota de Ipanema","Samba da Bênção"] }
    ]},
    { decada: "Obras literárias e teatrais", albuns: [
      { ano: "1933", titulo: "O Caminho para a Distância", tipo: "Livro de poemas · estreia literária" },
      { ano: "1935", titulo: "Forma e Exegese", tipo: "Livro de poemas · Prêmio Filipe d’Oliveira" },
      { ano: "1936", titulo: "Ariana, a Mulher", tipo: "Poema longo" },
      { ano: "1938", titulo: "Novos Poemas", tipo: "Livro de poemas" },
      { ano: "1943", titulo: "Cinco Elegias", tipo: "Livro de poemas" },
      { ano: "1946", titulo: "Poemas, Sonetos e Baladas", tipo: "Livro de poemas ilustrado por Carlos Leão" },
      { ano: "1949", titulo: "Pátria Minha", tipo: "Poema · edição especial impressa por João Cabral de Melo Neto" },
      { ano: "1954", titulo: "Antologia Poética", tipo: "Coletânea de poemas organizada pelo autor" },
      { ano: "1954/1956", titulo: "Orfeu da Conceição", tipo: "Peça teatral · premiada em 1954, montada em 1956" },
      { ano: "1957", titulo: "Livro de Sonetos", tipo: "Livro de poemas" },
      { ano: "1959", titulo: "Novos Poemas II", tipo: "Livro de poemas" },
      { ano: "1962", titulo: "Para Viver um Grande Amor", tipo: "Crônicas e poemas" },
      { ano: "1965", titulo: "Cordélia e o Peregrino", tipo: "Peça teatral" },
      { ano: "1966", titulo: "Para uma Menina com uma Flor", tipo: "Crônicas" },
      { ano: "1968", titulo: "Obra Poética", tipo: "Poesia reunida, organizada por Afrânio Coutinho" },
      { ano: "1970/1975", titulo: "A Arca de Noé", tipo: "Poemas infantis · ano de publicação divergente nas fontes" },
      { ano: "1977", titulo: "O Breve Momento", tipo: "Livro de poemas com serigrafias de Carlos Leão" }
    ]}
  ],

  premios: [
    "Prêmio de Literatura Filipe d’Oliveira por “Forma e exegese” (1935)",
    "“Orfeu da Conceição” premiada no concurso de teatro do IV Centenário de São Paulo (1954)",
    "Palma de Ouro em Cannes e Oscar de melhor filme estrangeiro para “Orfeu negro”, adaptação de sua peça (1959/1960)",
    "1º lugar no I Festival Nacional de Música Popular Brasileira da TV Excelsior com “Arrastão”, com Edu Lobo, e 2º lugar com “Valsa do amor que não vem”, com Baden Powell (1965)",
    "Prêmio Emmy para o especial de TV “A arca de Noé” (1981, póstumo)",
    "Gravação de “The Girl from Ipanema” escolhida pela Biblioteca do Congresso americano entre as grandes obras musicais (2005)",
    "Promoção póstuma a ministro de primeira classe do Itamaraty, equivalente a embaixador — Lei nº 12.265 (2010)",
    "Mascote dos Jogos Olímpicos do Rio batizado Vinícius em sua homenagem (2016)"
  ],

  fontes: [
    { nome: "Site oficial de Vinicius de Moraes — biografia e cronologia", url: "https://www.viniciusdemoraes.com.br/br/bio/vinicius" },
    { nome: "Site oficial de Vinicius de Moraes — “Samba da bênção” (letra)", url: "https://www.viniciusdemoraes.com.br/br/musica/musica/256/samba-da-bencao" },
    { nome: "Acervo Digital Vinicius de Moraes — Fundação Casa de Rui Barbosa", url: "http://acervo.viniciusdemoraes.com.br/pagina/8/apresentacao" },
    { nome: "Dicionário Cravo Albin da Música Popular Brasileira — Vinicius de Moraes", url: "https://dicionariompb.com.br/artista/vinicius-de-moraes/" },
    { nome: "Enciclopédia Itaú Cultural — Vinicius de Moraes", url: "https://enciclopedia.itaucultural.org.br/pessoas/771-vinicius-de-moraes" },
    { nome: "IMMuB — Instituto Memória Musical Brasileira", url: "https://immub.org/artista/vinicius-de-moraes" },
    { nome: "Discografia Brasileira (Discos do Brasil) — Vinicius de Moraes", url: "https://discografia.discosdobrasil.com.br/interprete/vinicius-de-moraes" },
    { nome: "Instituto Antonio Carlos Jobim — “Canção do amor demais”", url: "https://www.jobim.org/jobim/handle/2010/14733" },
    { nome: "Wikipedia (pt) — Vinicius de Moraes", url: "https://pt.wikipedia.org/wiki/Vin%C3%ADcius_de_Moraes" },
    { nome: "Discogs — fichas de álbuns (listas de faixas)", url: "https://www.discogs.com/pt_BR/release/3184460-Ornella-Vanoni-Vinicius-De-Moraes-Toquinho-La-Voglia-La-Pazzia-LIncoscienza-LAllegria" },
    { nome: "Wikimedia Commons — categoria Vinicius de Moraes (fotografias de licença livre)", url: "https://commons.wikimedia.org/wiki/Category:Vinicius_de_Moraes" }
  ],

  notaFotos:
    "Fotografias: somente imagens de licença livre do Wikimedia Commons, creditadas em cada legenda " +
    "com autor, licença e link para a página do arquivo. A foto principal (1970) é de Ricardo Alfieri, " +
    "em domínio público; as de 1959, 1967 e 1973 são do Acervo Arquivo Nacional, também em domínio " +
    "público; a escultura de Itapuã é de Magafuzula, CC BY-SA 3.0.",

  notaDiscografia:
    "Discografia verificada item a item nas fontes acima: 55 álbuns e projetos, incluindo discos como intérprete, álbuns de composições suas gravados por parceiros (Elizeth Cardoso, Ciro Monteiro, Marília Medalha), trilhas, infantis, ao vivo, versões estrangeiras e coletâneas póstumas — além de 17 obras literárias e teatrais listadas à parte. " +
    "Participações avulsas em discos de terceiros, compactos e reedições não foram somados; o IMMuB registra mais de 10 mil fonogramas com composições suas. " +
    "Onde as fontes divergem no ano de lançamento ou gravação, o ano aparece como intervalo (ex.: 1971/1974). " +
    "Álbuns marcados com “faixas completas” têm a lista integral verificada; nos demais, são exibidas apenas as faixas de destaque verificadas. " +
    "Limitações: algumas fichas da Discografia Brasileira trazem listas parciais ou títulos repetidos (como em “Nossa filha Gabriela” e “O bem-amado”), reproduzidos como constam na fonte; o destaque de “Vinicius–Drummond” resume os poemas declamados sem esgotar o LP duplo."
};
