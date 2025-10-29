export type Product = {
  id: number;
  name: string;
  category: string;
  size: string;
  abv?: string;
  price: string;
  badge?: string;
  description?: string;
  image?: string;
  oldPrice?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Bourbon Reserve',
    category: 'Whisky',
    size: '700 ml',
    abv: '45%',
    price: '179,00 RON',
    oldPrice: '199,00 RON',
    badge: 'Nou',
    image: '/assets/bourbon-reserve.jpg',
    description:
      'Bourbon Reserve oferă note bogate de caramel, vanilie și lemn de stejar — ideal neat sau cu un cub de gheață.',
  },
  {
    id: 2,
    name: 'Botanical Dry',
    category: 'Gin',
    size: '700 ml',
    abv: '41%',
    price: '129,00 RON',
  image: '/assets/botanical-dry.svg',
    description:
      'Un gin modern, cu infuzii botanice delicate, note florale și un finish rotund și uscat — perfect pentru un Martini.'
  },
  {
    id: 3,
    name: 'Caribbean Añejo',
    category: 'Rom',
    size: '700 ml',
    abv: '40%',
    price: '149,00 RON',
  image: '/assets/caribbean-anejo.svg',
    description:
      'Añejo maturat în butoaie tropicale, cu note de fructe confiate, toffee și condimente calde.'
  },
  {
    id: 4,
    name: 'Rosso Vermouth',
    category: 'Vermouth',
    size: '750 ml',
    abv: '16%',
    price: '59,00 RON',
  image: '/assets/rosso-vermouth.svg',
    description: 'Vermouth clasic, aromatic, excelent pentru Negroni sau servit rece cu gheață.'
  },
  {
    id: 5,
    name: 'Prosecco Brut',
    category: 'Spumant',
    size: '750 ml',
    abv: '11%',
    price: '55,00 RON',
  image: '/assets/prosecco-brut.svg',
    description: 'Un spumant proaspăt, cu buchet de mere și pere, ideal pentru aperitive.'
  },
  {
    id: 6,
    name: 'Amaro Herbes',
    category: 'Lichior',
    size: '700 ml',
    abv: '30%',
    price: '89,00 RON',
    badge: 'Limitat',
  image: '/assets/amaro-herbes.svg',
    description: 'Bitter aromatic pe bază de plante, excelent după masă sau în cocktailuri ambrate.'
  },
  {
    id: 7,
    name: 'Reposado Selecto',
    category: 'Tequila',
    size: '700 ml',
    abv: '38%',
    price: '169,00 RON',
  image: '/assets/reposado-selecto.svg',
    description: 'Tequila reposado, maturată în butoaie, cu note de caramel și agave coaptă.'
  },
  {
    id: 8,
    name: 'Pinot Noir',
    category: 'Vin roșu',
    size: '750 ml',
    abv: '13%',
    price: '79,00 RON',
  image: '/assets/pinot-noir.svg',
    description: 'Pinot Noir echilibrat, cu note de cireșe negre, pământ și tanini fini.'
  },
];

export default products;
