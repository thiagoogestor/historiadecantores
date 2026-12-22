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
  slug: "toquinho",
  nome: "Toquinho",
  nomeCompleto: "Antonio Pecci Filho",
  titulo: "O poeta do violão",
  frase: "A vida tem sempre razão",
  nascimento: "6 de julho de 1946 · São Paulo, SP",
  intro:
    "Cantor, compositor, arranjador e violonista. Do Bom Retiro para os palcos do mundo: " +
    "a parceria histórica com Vinicius de Moraes, o fenômeno “Aquarela”, os clássicos " +
    "infantis que atravessaram gerações e uma carreira que segue ativa mais de seis décadas depois.",

  trajetoriaIntro:
    "Da infância no Bom Retiro aos 60 anos de carreira: os fatos principais de cada fase, " +
    "pesquisados no site oficial, no Dicionário Cravo Albin, no IMMuB e em outras fontes citadas ao final da página.",

  /* Foto principal e fotos da trajetória: somente imagens de licença livre
     do Wikimedia Commons, com autor, licença e página do arquivo creditados
     na legenda. Estrutura reutilizável para os próximos cantores. */
  fotoPrincipal: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Toquinho-75_%2827422146651%29.jpg/1280px-Toquinho-75_%2827422146651%29.jpg",
    alt: "Toquinho tocando violão e cantando ao microfone durante uma apresentação em 2016",
    legenda: "Toquinho em apresentação, 2016.",
    credito: "Relicário",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/deed.pt_BR",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Toquinho-75_(27422146651).jpg"
  },

  numeros: [
    { valor: "1946", rotulo: "nascimento, em São Paulo" },
    { valor: "≈120", rotulo: "canções com Vinicius de Moraes" },
    { valor: "1.000+", rotulo: "shows da dupla Toquinho & Vinicius" },
    { valor: "86", rotulo: "álbuns e projetos listados nesta página" },
    { valor: "2021", rotulo: "Grammy Latino de Melhor Álbum Instrumental" }
  ],

  /* Linha do tempo por década. Fontes citadas ao final da página. */
  linhaDoTempo: [
    {
      periodo: "1946 – 1959",
      titulo: "Infância e o “toquinho de gente”",
      texto:
        "Antonio Pecci Filho nasce em 6 de julho de 1946 no Bom Retiro, bairro paulistano de forte presença italiana, filho de Antonio Pecci e Diva Pecci. " +
        "Pequeno para a idade, ganha da mãe o apelido que o acompanharia para sempre: “meu toquinho de gente”. " +
        "O primeiro contato com o violão acontece na casa da prima Cleize — a curiosidade de como tanta música podia sair de apenas seis cordas nunca mais o largou."
    },
    {
      periodo: "Anos 1960",
      titulo: "Formação, festivais e os primeiros discos",
      texto:
        "Aos 14 anos começa a estudar com Paulinho Nogueira, seu grande mestre; depois vêm harmonia com Edgard Gianullo, violão clássico com Isaías Sávio e orquestração com Léo Peracchi e Oscar Castro Neves. " +
        "Estreia profissionalmente em 1960, como instrumentista nos shows de Walter Silva no Teatro Paramount, ao lado da geração de Elis Regina, Zimbo Trio, Marcos Valle e Chico Buarque — com quem compõe “Lua cheia” em 1963, sua primeira melodia a receber letra. " +
        "Em 1964 grava o primeiro compacto (“Primavera” / “Só tinha de ser com você”) e em 1966 lança o primeiro LP, o instrumental “O violão de Toquinho”. " +
        "Participa de festivais (III FIC, 1968, com “Boca da noite”, parceria com Paulo Vanzolini), de musicais da TV Record e da TV Excelsior, e inicia as parcerias com Jorge Benjor: “Carolina, Carol Bela”, “Zana” e “Que maravilha”. " +
        "Em 1969 vai à Itália, onde Chico Buarque estava exilado: faz uma temporada de shows com ele e participa do disco “La vita, amico, è l’arte dell’incontro”, em homenagem a Vinicius de Moraes — o passo decisivo para o encontro que mudaria sua vida."
    },
    {
      periodo: "Anos 1970",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Vinicius_de_Moraes_e_Toquinho%2C_1973.jpg/960px-Vinicius_de_Moraes_e_Toquinho%2C_1973.jpg",
        alt: "Vinicius de Moraes e Toquinho se apresentando juntos em 1973, em fotografia em preto e branco",
        legenda: "Vinicius de Moraes e Toquinho, agosto de 1973 — a dupla que compôs cerca de 120 canções.",
        credito: "Acervo Arquivo Nacional (fotógrafo desconhecido)",
        licenca: "domínio público",
        licencaUrl: "https://commons.wikimedia.org/wiki/File:Vinicius_de_Moraes_e_Toquinho,_1973.jpg",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Vinicius_de_Moraes_e_Toquinho,_1973.jpg"
      },
      titulo: "A era de ouro com Vinicius de Moraes",
      texto:
        "De volta ao Brasil em 1970, lança o segundo LP solo, no qual “Que maravilha” se torna seu primeiro grande sucesso. No mesmo ano, Vinicius de Moraes o convida para acompanhar Maria Creuza numa temporada na boate La Fusa, em Buenos Aires. Nasce ali a dupla Toquinho & Vinicius. " +
        "A primeira parceria é “Como dizia o poeta”; em 1971, o álbum “Como dizia o poeta… música nova” traz “Tarde em Itapoã”, “Mais um adeus” e “A tonga da mironga do kabuletê”. A dupla inaugura o Teatro Paiol, em Curitiba, e cria o Circuito Universitário, levando a música brasileira às universidades de todo o país. " +
        "Ao longo da década compõem trilhas para novelas (“O bem-amado”, “Fogo sobre terra”) e teatro, gravam na Itália com Ornella Vanoni e, em 1977, dividem o palco do Canecão com Tom Jobim e Miúcha numa temporada histórica de oito meses. " +
        "Em 1974, no LP solo “Boca da noite”, Toquinho grava “Uma rosa em minha mão” — cuja melodia, anos depois, daria origem a “Aquarela”. Em 1979, a dupla celebra dez anos com o disco “10 anos de Toquinho e Vinícius”. " +
        "No total, foram cerca de 120 canções e mais de mil shows em 11 anos de parceria."
    },
    {
      periodo: "Anos 1980",
      titulo: "Aquarela, Itália e os clássicos infantis",
      texto:
        "Em 1980, Toquinho e Vinicius lançam “A arca de Noé”, projeto infantil com Chico Buarque, Milton Nascimento, Elis Regina, MPB4 e outros — “O pato”, “A casa”, “A pulga” e “A corujinha” entram para o imaginário de gerações. " +
        "Vinicius morre em 9 de julho de 1980; o último disco da dupla, “Um pouco de ilusão”, sai ainda naquele ano. Toquinho retoma a carreira solo com “Doce vida” (1981) e lança “A arca de Noé 2”. " +
        "Em 1982, compõe com o italiano Maurizio Fabrizio a melodia de “Acquarello”, a partir de “Uma rosa em minha mão”, com letra de Guido Morra. O disco rende a Toquinho o Disco de Ouro na Itália, apontado como o primeiro de um artista brasileiro no exterior. " +
        "Em 1983, a versão em português, “Aquarela”, vira fenômeno no Brasil — e no mesmo ano sai “Casa de brinquedos”, com “O caderno”, em parceria com Mutinho. " +
        "A década segue com “Sonho dourado” (1984), “A luz do solo” (1985, só voz e violão), “Coisas do coração” (1986), temporadas no Japão com o saxofonista Sadao Watanabe e o projeto “Canção de todas as crianças”, com Elifas Andreato, que transforma em música os direitos da criança e recebe reconhecimento da ONU."
    },
    {
      periodo: "Anos 1990",
      titulo: "Consolidação internacional e 30 anos de música",
      texto:
        "Com agenda intensa no Brasil, Itália, Espanha, Japão e América Latina, Toquinho lança “O viajante do sonho” em versões italiana, portuguesa e espanhola (1991–1992) e celebra três décadas de carreira com “Trinta anos de música” (1994), ao lado de Gilberto Gil, Chico Buarque, Quarteto em Cy e Jorge Benjor. " +
        "Ganha prêmios APETESP pelas trilhas teatrais de “Casa de brinquedos” (1996) e “Canção dos direitos da criança” (1998), lança o primeiro CD-ROM de um artista brasileiro (1997) e se torna padrinho do Projeto Guri. " +
        "Em 1999, é jurado do Festival de San Remo ao lado de José Carreras e Ennio Morricone, grava com Paulinho Nogueira, seu mestre, e registra ao vivo “Sinal aberto”, com Paulinho da Viola — incluindo “Caso encerrado”, primeira parceria dos dois."
    },
    {
      periodo: "Anos 2000",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Badi_Assad_e_Toquinho.jpg",
        alt: "Toquinho e a violonista Badi Assad tocando juntos no palco em São João da Boa Vista, em 2009",
        legenda: "Com Badi Assad na 32ª Semana Guiomar Novaes, em São João da Boa Vista, 7 de setembro de 2009.",
        credito: "Gustavojazra",
        licenca: "CC BY-SA 3.0",
        licencaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.pt_BR",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Badi_Assad_e_Toquinho.jpg"
      },
      titulo: "DVD pioneiro, orquestras e 40 anos de música",
      texto:
        "Em 2000, lança o que as fontes descrevem como o primeiro DVD produzido no Brasil, comemorando 35 anos de carreira. Inicia a parceria com Paulo César Pinheiro, que renderia o álbum “Mosaico”, e multiplica os projetos com orquestras: “Toquinho e Orquestra Jazz Sinfônica” (2002) e as versões orquestrais de “Herdeiros do futuro” com o Projeto Guri. " +
        "“Só tenho tempo pra ser feliz” (2003) traz inéditas com Mutinho e Paulinho da Viola; o clipe animado de “Aquarela” vence o Liv Ullmann Peace Prize no Festival Internacional de Cinema Infantil de Chicago. " +
        "Em 2004, o “Tributo à Bossa Nova” reúne 30 canções do movimento. Em 2006, recebe a condecoração de oficial suplementar da Ordem do Rio Branco e, em 2008, grava com o MPB4 o CD/DVD “40 anos de música”."
    },
    {
      periodo: "Anos 2010",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Toquinho_Cremona_5th_aug_2010.jpg/960px-Toquinho_Cremona_5th_aug_2010.jpg",
        alt: "Toquinho cantando e tocando violão em show em Cremona, na Itália, em 2010",
        legenda: "Show em Cremona, Itália, 5 de agosto de 2010 — a ligação com a Itália atravessa toda a carreira.",
        credito: "Rei Momo",
        licenca: "domínio público",
        licencaUrl: "https://commons.wikimedia.org/wiki/File:Toquinho_Cremona_5th_aug_2010.jpg",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:Toquinho_Cremona_5th_aug_2010.jpg"
      },
      titulo: "Homenagens, 50 anos de carreira e reconhecimento",
      texto:
        "Em 2010, assina as versões brasileiras das canções do musical “Cats”. Grava com Paulo Ricardo um álbum de releituras de Vinicius (2011) e lança “Quem viver verá”, de inéditas com parceiros como Carlinhos Vergueiro, Eduardo Gudin e Francis Hime. " +
        "Em 2012, entra para a lista dos 30 maiores ícones brasileiros da guitarra e do violão da Rolling Stone Brasil e recebe o Latin Grammy Lifetime Achievement Award, o prêmio à excelência musical. " +
        "Dedica 2013 ao centenário de Vinicius, com o álbum “Obrigado, Vinicius”, faz turnê pela França com a violoncelista Ophélie Gaillard e, em 2016, grava o DVD “50 anos de carreira”, iniciando a colaboração com a cantora Camilla Faustino. Segue em turnês comemorativas pelo país até o fim da década."
    },
    {
      periodo: "Anos 2020 – hoje",
      foto: {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/TOQUINHO_piacenza_27_lug_2022_01.jpg/960px-TOQUINHO_piacenza_27_lug_2022_01.jpg",
        alt: "Toquinho e a cantora Camilla Faustino se apresentando em Piacenza, na Itália, em 2022",
        legenda: "Com Camilla Faustino em Piacenza, Itália, 27 de julho de 2022.",
        credito: "Rei Momo",
        licenca: "CC0 (domínio público)",
        licencaUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.pt_BR",
        fonteUrl: "https://commons.wikimedia.org/wiki/File:TOQUINHO_piacenza_27_lug_2022_01.jpg"
      },
      titulo: "Grammy Latino e 60 anos de carreira",
      texto:
        "Em 2020, lança “A arte de viver”, álbum de inéditas com letras de Paulo César Pinheiro. No mesmo ano, apresenta-se com Yamandu Costa no Rio Montreux Jazz Festival; a gravação vira o álbum “Bachianinha”, vencedor do Grammy Latino 2021 de Melhor Álbum Instrumental. " +
        "Participa do single “Comerte entera”, do espanhol C. Tangana, faz turnê pela Itália e, em 2023, lança “Novas cores, eternas canções”, releituras dos clássicos com Sandy, Mart’nália, Carlinhos Brown, Caetano Veloso e outros — completado em versão deluxe em 2024. " +
        "Com shows comemorativos dos 60 anos de carreira e documentários sobre sua trajetória, Toquinho segue em atividade, unindo gerações em torno do violão."
    }
  ],

  /* Vídeos verificados um a um via oEmbed do YouTube (disponíveis e incorporáveis). */
  videos: [
    { id: "zrKZm6i_-NI", titulo: "Aquarela", canal: "Biscoito Fino", nota: "O clássico de 1983, em registro do DVD MPB em Cena." },
    { id: "Y-H8X-8mYy8", titulo: "Tarde em Itapuã (ao vivo, part. Paulo Ricardo)", canal: "Deck", nota: "A parceria com Vinicius no DVD 50 Anos de Carreira (2016)." },
    { id: "9rQu2kFITxA", titulo: "Que Maravilha (ao vivo)", canal: "Deck", nota: "Parceria com Jorge Benjor, do DVD 50 Anos de Carreira." },
    { id: "KZTPRUNSDyE", titulo: "O Caderno — Toquinho e Sandy", canal: "Toquinho Oficial", nota: "Releitura do clássico infantil no projeto Novas Cores, Eternas Canções." },
    { id: "Ck9rRkMsBNc", titulo: "Regra Três — Toquinho e Mart’nália", canal: "Toquinho Oficial", nota: "O clássico com Vinicius relido com Mart’nália." },
    { id: "eJxyGVeDYiA", titulo: "Bachianinha — Toquinho & Yamandu Costa (show completo)", canal: "Nas Nuvens Music Group", nota: "Show ao vivo no Rio Montreux Jazz Festival, origem do álbum vencedor do Grammy Latino 2021." }
  ],

  /* Discografia verificada item a item nas fontes citadas ao final da página.
     Inclui álbuns solo, colaborações, trilhas, infantis, ao vivo, versões
     estrangeiras e coletâneas. Participações avulsas e reedições não foram
     somadas. "faixas" = lista completa verificada; "destaques" = faixas de
     destaque verificadas (não é a lista completa do álbum). */
  discografia: [
    { decada: "Anos 1960", albuns: [
      { ano: "1966", titulo: "O Violão de Toquinho", tipo: "Solo instrumental" },
      { ano: "1969", titulo: "La vita, amico, è l’arte dell’incontro", tipo: "Com Sergio Endrigo e Giuseppe Ungaretti" }
    ]},
    { decada: "Anos 1970", albuns: [
      { ano: "1970", titulo: "Toquinho", tipo: "Solo", faixas: ["Na Água Negra da Lagoa","La Barca","Tocando Pra Silvinha","Chuva na Praia de Juqui","Que Maravilha","Zana","Bachianinha Nº 1","De Ontem Pra Hoje","Dobrando a Esquina","Carolina, Carol Bela","Evocação de Jacob"] },
      { ano: "1970", titulo: "Vinicius de Moraes en “La Fusa” con Maria Creuza y Toquinho", tipo: "Com Vinicius e Maria Creuza", faixas: ["Copa do Mundo","A Felicidade","Tomara","Que Maravilha","Lamento no Morro","Berimbau-Consolação","Irene","Canto de Ossanha","Garota de Ipanema","Samba em Prelúdio","Catendé","Valsa da Tunisia","Eu Sei Que Vou Te Amar","Minha Namorada","Si Todos Fossem Iguais a Você"] },
      { ano: "1971", titulo: "Como Dizia o Poeta… Música Nova", tipo: "Com Vinicius e Marília Medalha", faixas: ["Tarde em Itapoã","Como Dizia o Poeta","Tomara","Valsa para o Ausente","Samba de Gesse","A Tonga da Mironga do Kabuletê","A Bênção, Bahia","Mais um Adeus","A Vez do Dombe","O Grande Apelo","Samba da Rosa","Melancia e Coco Verde"] },
      { ano: "1971", titulo: "Per vivere un grande amore", tipo: "Com Vinicius · edição italiana" },
      { ano: "1971/1972", titulo: "São Demais os Perigos desta Vida…", tipo: "Com Vinicius", destaques: ["Regra Três"] },
      { ano: "1971", titulo: "Toquinho e Vinícius", tipo: "Com Vinicius", destaques: ["Sei Lá (A Vida Tem Sempre Razão)"] },
      { ano: "1971", titulo: "Vinicius + Bethania + Toquinho en La Fusa – Mar Del Plata", tipo: "Com Vinicius e Maria Bethânia · ao vivo" },
      { ano: "1972", titulo: "Vinícius Canta “Nossa Filha Gabriela”", tipo: "Trilha de novela, com Vinicius" },
      { ano: "1973", titulo: "O Bem Amado", tipo: "Trilha sonora da telenovela, com Vinicius" },
      { ano: "1973", titulo: "Poeta, Moça e Violão", tipo: "Com Vinicius e Clara Nunes · ao vivo" },
      { ano: "1973", titulo: "Toquinho & Guarnieri – Botequim", tipo: "Trilha teatral, com Gianfrancesco Guarnieri" },
      { ano: "1974", titulo: "Boca da Noite", tipo: "Solo", destaques: ["Uma Rosa em Minha Mão","Boca da Noite","No Fim Não Se Perde Nada","Noite Longa","Presença","Asa Branca"] },
      { ano: "1974", titulo: "Toquinho, Vinícius e Amigos", tipo: "Com Vinicius e convidados" },
      { ano: "1974", titulo: "Fogo sobre Terra", tipo: "Trilha sonora da telenovela, com Vinicius" },
      { ano: "1974", titulo: "Vinícius & Toquinho", tipo: "Com Vinicius", faixas: ["Como É Duro Trabalhar","Samba da Volta","A Carta Que Não Foi Mandada","Triste Sertão","Carta ao Tom 74","Canto e Contraponto","Samba pra Vinicius","Sem Medo","Samba do Jato","As Cores de Abril","Tudo na Mais Santa Paz"] },
      { ano: "1975", titulo: "Vinícius / Toquinho", tipo: "Com Vinicius", faixas: ["Turbilhão","Onde Anda Você","Um Homem Chamado Alfredo","Se Ela Quisesse","Acorde Solto no Ar","Conjugação do Ausente","Maresia","Choro de Nada","Meu Pranto Rolou","Choro Chorado pra Paulinho Nogueira","Separação","As Razões do Coração","Adeus","O Filho Que Eu Quero Ter","Pedro, Meu Filho"] },
      { ano: "1975", titulo: "O Poeta e o Violão", tipo: "Com Vinicius · gravado na Itália" },
      { ano: "1976", titulo: "La voglia, la pazzia, l’incoscienza, l’allegria", tipo: "Com Vinicius e Ornella Vanoni" },
      { ano: "1976", titulo: "Il Brasile nella chitarra strumentale", tipo: "Solo instrumental · Itália" },
      { ano: "1977", titulo: "Toquinho Tocando", tipo: "Solo instrumental" },
      { ano: "1977", titulo: "The Best of Vinicius & Toquinho", tipo: "Coletânea, com Vinicius" },
      { ano: "1977", titulo: "Tom, Vinícius, Toquinho, Miúcha", tipo: "Ao vivo no Canecão", faixas: ["Estamos Aí (Abertura)","Dia da Criação","Tarde em Itapuã","Gente Humilde","Carta ao Tom","Carta do Tom","Corcovado","Wave","Pela Luz dos Olhos Teus","Saia do Caminho","Samba pra Vinicius","Vai Levando","Água de Beber","Garota de Ipanema","Sei Lá (A Vida Tem Sempre Razão)","Minha Namorada","Chega de Saudade","Se Todos Fossem Iguais a Você","Estamos Aí (Final)"] },
      { ano: "1978", titulo: "Enciclopédia da Música Brasileira – Toquinho", tipo: "Coletânea" },
      { ano: "1978", titulo: "Pequeno Perfil de um Cidadão Comum", tipo: "Solo" },
      { ano: "1979", titulo: "10 Anos de Toquinho e Vinícius", tipo: "Com Vinicius · regravações em pot-pourri", destaques: ["Tarde em Itapoã","Regra Três","Samba da Volta","Carta ao Tom 74","Como Dizia o Poeta","Mais um Adeus","As Cores de Abril","O Filho Que Eu Quero Ter"] }
    ]},
    { decada: "Anos 1980", albuns: [
      { ano: "1980", titulo: "Sempre Amigos", tipo: "Com Paulinho Nogueira · instrumental" },
      { ano: "1980", titulo: "Um Pouco de Ilusão", tipo: "Com Vinicius · lançado após a morte do poeta" },
      { ano: "1980", titulo: "A Arca de Noé", tipo: "Infantil · vários intérpretes", faixas: ["A Arca de Noé — Chico Buarque e Milton Nascimento","O Pato — MPB4","A Corujinha — Elis Regina","A Foca — Alceu Valença","As Abelhas — Moraes Moreira","A Pulga — Bebel Gilberto","Aula de Piano — As Frenéticas","A Porta — Fábio Jr.","A Casa — Boca Livre","São Francisco — Ney Matogrosso","O Gato — Marina Lima","O Relógio — Walter Franco","Menininha — Toquinho","Final (Orquestrado)"] },
      { ano: "1981/1982", titulo: "A Arca de Noé 2", tipo: "Infantil · vários intérpretes", faixas: ["Abertura — Dionísio Azevedo","O Leão — Fagner","O Pinguim — Toquinho","O Pintinho — As Frenéticas","A Cachorrinha — Tom Jobim e Elas","O Girassol — Jane Duboc","O Ar (O Vento) — Boca Livre","O Peru — Elba Ramalho","O Porquinho — Grande Otelo","A Galinha d’Angola — Ney Matogrosso","A Formiga — Clara Nunes","Os Bichinhos e o Homem — Céu da Boca","O Filho Que Eu Quero Ter — Paulinho da Viola"] },
      { ano: "1981", titulo: "Doce Vida", tipo: "Solo" },
      { ano: "1981/1983", titulo: "Toquinho, la chitarra e gli amici", tipo: "Itália" },
      { ano: "1982", titulo: "Toquinho ao Vivo em Montreaux", tipo: "Ao vivo" },
      { ano: "1982/1983", titulo: "Acquarello", tipo: "Solo · edição italiana · Disco de Ouro na Itália" },
      { ano: "1983", titulo: "Acuarela", tipo: "Solo · edição em espanhol" },
      { ano: "1983", titulo: "Aquarela", tipo: "Solo", faixas: ["Outra História","Doce Lembrança","Esse Menino","Acauã","Conversando","Palavras Cruzadas","Aquarela","Um Abraço ao Papete","Conto de Areia / Minha Festa","Acende uma Lua no Céu","Amigo Paco de Lucia","Corinthians do Meu Coração","Alô, Alô"] },
      { ano: "1983", titulo: "Casa de Brinquedos", tipo: "Infantil · vários intérpretes", faixas: ["Abertura — Dionísio Azevedo","A Bicicleta — Simone","O Robô — Tom Zé","A Bailarina — Lucinha Lins","O Avião — Toquinho","O Trenzinho — Roupa Nova","Os Super-Heróis — MPB4","O Caderno — Chico Buarque","O Macaquinho de Pilha — Paulinho Boca de Cantor e Carlinhos Vergueiro","A Espingarda de Rolha — Baby Consuelo","A Bola — Moraes Moreira","O Ursinho de Pelúcia — Cláudio Nucci"] },
      { ano: "1984", titulo: "Sonho Dourado", tipo: "Solo", destaques: ["Ao Que Vai Chegar"] },
      { ano: "1984", titulo: "Bella la vita", tipo: "Solo · edição italiana" },
      { ano: "1985", titulo: "A Luz do Solo", tipo: "Solo · ao vivo, voz e violão" },
      { ano: "1986", titulo: "Coisas do Coração", tipo: "Solo", destaques: ["Caso Sério","Coisas do Coração"] },
      { ano: "1986", titulo: "Le storie di una storia sola", tipo: "Solo · Itália" },
      { ano: "1986/1987", titulo: "Vamos Juntos", tipo: "Ao vivo em Tóquio, com Sadao Watanabe" },
      { ano: "1986/1987", titulo: "Canção de Todas as Crianças", tipo: "Infantil, com Elifas Andreato" },
      { ano: "1988", titulo: "Made in Coração", tipo: "Com Sadao Watanabe", destaques: ["Made in Coração"] },
      { ano: "1989", titulo: "Toquinho in Canta Brasil", tipo: "Ao vivo · Itália" },
      { ano: "1989/1990", titulo: "À Sombra de um Jatobá", tipo: "Solo", destaques: ["Lindo e Triste Brasil","Prêmio e Castigo"] }
    ]},
    { decada: "Anos 1990", albuns: [
      { ano: "1990", titulo: "Toquinho Instrumental", tipo: "Coletânea instrumental" },
      { ano: "1991/1992", titulo: "Il viaggiatore del sogno", tipo: "Solo · edição italiana" },
      { ano: "1992", titulo: "O Viajante do Sonho", tipo: "Solo · edição brasileira" },
      { ano: "1992", titulo: "El viajero del sueño", tipo: "Solo · edição em espanhol" },
      { ano: "1993", titulo: "La vita è l’arte dell’incontro", tipo: "Coletânea para o mercado italiano" },
      { ano: "1994/1995", titulo: "Trinta Anos de Música", tipo: "Regravações com convidados" },
      { ano: "1996", titulo: "Toquinho e suas Canções Preferidas", tipo: "Solo · CD duplo" },
      { ano: "1997", titulo: "Canções dos Direitos da Criança", tipo: "Infantil, com Elifas Andreato" },
      { ano: "1997", titulo: "Brasiliando", tipo: "Itália · Disco de Ouro" },
      { ano: "1997", titulo: "Herdeiros do Futuro", tipo: "Infantil, com Elifas Andreato e convidados" },
      { ano: "1999", titulo: "Italiano", tipo: "Versão italiana de Brasiliando" },
      { ano: "1999", titulo: "Toquinho – Paulinho Nogueira", tipo: "Colaboração instrumental" },
      { ano: "1999", titulo: "Vivendo Vinicius", tipo: "Ao vivo, com Baden Powell, Carlos Lyra e Miúcha" },
      { ano: "1999", titulo: "Sinal Aberto", tipo: "Ao vivo, com Paulinho da Viola", destaques: ["Caso Encerrado"] }
    ]},
    { decada: "Anos 2000", albuns: [
      { ano: "2001", titulo: "Coleção Toquinho e Orquestra", tipo: "Com orquestra · série de 3 CDs" },
      { ano: "2001", titulo: "Canciones de los derechos de los niños", tipo: "Infantil · edição em espanhol" },
      { ano: "2002", titulo: "Amigos e Canções", tipo: "Coletânea" },
      { ano: "2002", titulo: "Herdeiros do Futuro – com Projeto Guri", tipo: "Infantil, com orquestra e coro do Projeto Guri" },
      { ano: "2002", titulo: "Ensinando a Viver", tipo: "Infantil · projeto educacional" },
      { ano: "2002", titulo: "Toquinho e Orquestra Jazz Sinfônica", tipo: "Com orquestra" },
      { ano: "2003", titulo: "Só tenho tempo pra ser feliz", tipo: "Solo", destaques: ["Só Tenho Tempo pra Ser Feliz","Canção pra Jade","Amor Ateu","Caso Encerrado","Vem Viver","Lindo e Triste Brasil"] },
      { ano: "2003", titulo: "Le canzoni della mia vita", tipo: "Coletânea · Itália" },
      { ano: "2004", titulo: "Bossa Nova Para Sempre", tipo: "Releituras de bossa nova" },
      { ano: "2005", titulo: "Toquinho no Mundo da Criança", tipo: "Infantil · CD/DVD" },
      { ano: "2005", titulo: "Mosaico", tipo: "Músicas de Toquinho e Paulo César Pinheiro" },
      { ano: "2005", titulo: "Passatempo – Retrato de uma época", tipo: "Releituras" },
      { ano: "2005", titulo: "Maxximum", tipo: "Coletânea" },
      { ano: "2008", titulo: "Toquinho e MPB4 – 40 anos de música", tipo: "Ao vivo, com MPB4", destaques: ["Tarde em Itapoã","Carta ao Tom","A Casa","Se Todos Fossem Iguais a Você","Faz Parte do Meu Show","Canto Triste"] }
    ]},
    { decada: "Anos 2010", albuns: [
      { ano: "2011", titulo: "Toquinho e Paulo Ricardo cantam Vinícius", tipo: "Releituras de Vinicius", destaques: ["Romeu e Julieta"] },
      { ano: "2011/2012", titulo: "Quem Viver Verá", tipo: "Solo · inéditas", destaques: ["Quem Viver Verá","Regra Três","Romeu e Julieta","Meu Canto","Obra de Arte","Joana","Vento Leste","Antonico"] },
      { ano: "2013", titulo: "Obrigado, Vinicius", tipo: "Releituras de Vinicius com Jobim, Baden Powell e Carlos Lyra" },
      { ano: "2016", titulo: "Canto da Sereia", tipo: "Com Ophélie Gaillard e Gabriel Sivak" },
      { ano: "2016", titulo: "O melhor da parceria – Toquinho & Vinicius", tipo: "Coletânea digital · 30 faixas de 1970–1975" },
      { ano: "2018", titulo: "Toquinho – 50 anos de carreira", tipo: "Ao vivo" }
    ]},
    { decada: "Anos 2020", albuns: [
      { ano: "2020", titulo: "A arte de viver", tipo: "Solo · letras de Paulo César Pinheiro" },
      { ano: "2021", titulo: "Bachianinha", tipo: "Ao vivo com Yamandu Costa · Grammy Latino 2021", destaques: ["Bachianinha Nº 1","Asa Branca","Odeon","Apelo"] },
      { ano: "2023/2024", titulo: "Novas cores, eternas canções", tipo: "Regravações com convidados · versão deluxe em 2024", destaques: ["Aquarela — com Carlinhos Brown","O Caderno — com Sandy","Tarde em Itapuã — com Caetano Veloso","Regra Três — com Mart’nália","Mais um Adeus — com Clara Buarque"] },
      { ano: "2026", titulo: "Bossa Sempre Nova", tipo: "Com Luísa Sonza e Roberto Menescal", destaques: ["Consolação","Só Tinha de Ser com Você","Carta ao Tom 74","Onde Anda Você","Tarde em Itapoã"] }
    ]}
  ],

  premios: [
    "Disco de Ouro na Itália por “Acquarello” (1982/1983), apontado como o primeiro de um artista brasileiro no exterior",
    "Prêmios APETESP de melhor trilha sonora e melhor música composta — “Casa de brinquedos” (1996) e “Canção dos direitos da criança” (1998)",
    "Disco de Ouro na Itália por “Brasiliando”/“Italiano” (1997–1999)",
    "Liv Ullmann Peace Prize no Festival Internacional de Cinema Infantil de Chicago, pelo clipe animado de “Aquarela” (2003)",
    "Oficial suplementar da Ordem do Rio Branco (2006)",
    "Entre os 30 maiores ícones brasileiros da guitarra e do violão — Rolling Stone Brasil (2012)",
    "Latin Grammy Lifetime Achievement Award — Prêmio à Excelência Musical (2012)",
    "Grammy Latino de Melhor Álbum Instrumental por “Bachianinha”, com Yamandu Costa (2021)"
  ],

  fontes: [
    { nome: "Site oficial de Toquinho — biografia e cronologia", url: "https://www.toquinho.com.br/" },
    { nome: "Site oficial de Toquinho — discografia", url: "https://www.toquinho.com.br/discografia/" },
    { nome: "Dicionário Cravo Albin da Música Popular Brasileira — Toquinho", url: "https://dicionariompb.com.br/artista/toquinho/" },
    { nome: "IMMuB — Instituto Memória Musical Brasileira", url: "https://immub.org/artista/toquinho" },
    { nome: "Wikipedia (pt) — Toquinho", url: "https://pt.wikipedia.org/wiki/Toquinho" },
    { nome: "Itaú Cultural — biografia resumida (2016)", url: "https://www.itaucultural.org.br/orquestra-furiosa-e-toquinho?p=2" },
    { nome: "Latin Grammy — Toquinho", url: "https://www.latingrammy.com/en/artists/toquinho-39816/" },
    { nome: "Discografia Brasileira (Discos do Brasil)", url: "https://discografia.discosdobrasil.com.br/musico/6829" },
    { nome: "Discogs — fichas de álbuns (listas de faixas)", url: "https://www.discogs.com/artist/23478" },
    { nome: "Wikimedia Commons — categoria Toquinho (fotografias de licença livre)", url: "https://commons.wikimedia.org/wiki/Category:Toquinho" }
  ],

  notaFotos:
    "Fotografias: somente imagens de licença livre do Wikimedia Commons, creditadas em cada legenda " +
    "com autor, licença e link para a página do arquivo. A foto principal (2016) é de Relicário, CC BY 2.0; " +
    "a de 1973 com Vinicius é do Acervo Arquivo Nacional, em domínio público; as demais são de Gustavojazra " +
    "(CC BY-SA 3.0) e Rei Momo (domínio público/CC0).",

  notaDiscografia:
    "Discografia verificada item a item nas fontes acima: 86 álbuns e projetos, incluindo colaborações, trilhas, infantis, ao vivo, versões estrangeiras e coletâneas. " +
    "Participações avulsas em discos de terceiros (mais de 120, segundo o IMMuB), compactos e reedições não foram somados. " +
    "Onde as fontes divergem no ano de lançamento, o ano aparece como intervalo (ex.: 2011/2012). " +
    "Álbuns marcados com “faixas completas” têm a lista integral verificada; nos demais, são exibidas apenas as faixas de destaque verificadas."
};
