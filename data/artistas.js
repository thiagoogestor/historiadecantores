/* História de Cantores — registro dos artistas do projeto.
   Alimenta a grade da página principal (index.html) e a navegação
   "outros cantores" no rodapé de cada página.
   Para adicionar um cantor: crie data/<slug>.js + <slug>.html e
   acrescente uma entrada aqui. Fotos: licença livre (Wikimedia Commons),
   creditadas na página de cada artista. */

window.ARTISTAS = [
  {
    slug: "vinicius-de-moraes",
    nome: "Vinicius de Moraes",
    anos: "1913 – 1980",
    chamada:
      "O poetinha: do soneto à bossa nova, dos afro-sambas com Baden Powell à dupla histórica com Toquinho.",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Vinicius.jpg/960px-Vinicius.jpg",
    fotoAlt: "Vinicius de Moraes em 1970"
  },
  {
    slug: "chico-buarque",
    nome: "Chico Buarque",
    anos: "1944 – hoje",
    chamada:
      "A unanimidade nacional: festivais, censura driblada com pseudônimo, teatro e literatura premiada.",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Chico_buarque_-_porto_alegrers.jpg/960px-Chico_buarque_-_porto_alegrers.jpg",
    fotoAlt: "Chico Buarque em apresentação em Porto Alegre, 2007"
  },
  {
    slug: "caetano-veloso",
    nome: "Caetano Veloso",
    anos: "1942 – hoje",
    chamada:
      "O poeta da Tropicália: de Santo Amaro ao exílio em Londres e à consagração mundial.",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Caetano_Veloso_%28cropped%29.jpg/960px-Caetano_Veloso_%28cropped%29.jpg",
    fotoAlt: "Caetano Veloso em festival na Cidade do México, 2019"
  },
  {
    slug: "toquinho",
    nome: "Toquinho",
    anos: "1946 – hoje",
    chamada:
      "O poeta do violão: a parceria com Vinicius, o fenômeno “Aquarela” e os clássicos infantis.",
    foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Toquinho-75_%2827422146651%29.jpg/960px-Toquinho-75_%2827422146651%29.jpg",
    fotoAlt: "Toquinho tocando violão em apresentação, 2016"
  }
];
