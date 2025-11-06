export type Product = {
  id: number;
  name: string;
  category: string;
  size: string;
  abv?: string;
  price: string;
  badge?: string;
  oldPrice?: string;
  image?: string;
  description?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Bourbon Reserve',
    category: 'Whisky',
    size: '700 ml',
    abv: '45%',
    price: '179,00 RON',
    badge: 'Nou',
    image: 'https://via.placeholder.com/150x200/8B4513/FFFFFF?text=Bourbon+Reserve',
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
    image: 'https://via.placeholder.com/150x200/90EE90/1a1214?text=Botanical+Dry',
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
    image: 'https://via.placeholder.com/150x200/D2691E/FFFFFF?text=Caribbean+Anejo',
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
    image: 'https://via.placeholder.com/150x200/8B0000/FFFFFF?text=Rosso+Vermouth',
    description: 'Vermouth clasic, aromatic, excelent pentru Negroni sau servit rece cu gheață.'
  },
  {
    id: 5,
    name: 'Prosecco Brut',
    category: 'Spumant',
    size: '750 ml',
    abv: '11%',
    price: '55,00 RON',
    image: 'https://via.placeholder.com/150x200/FFD700/1a1214?text=Prosecco+Brut',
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
    image: 'https://via.placeholder.com/150x200/654321/FFFFFF?text=Amaro+Herbes',
    description: 'Bitter aromatic pe bază de plante, excelent după masă sau în cocktailuri ambrate.'
  },
  {
    id: 7,
    name: 'Reposado Selecto',
    category: 'Tequila',
    size: '700 ml',
    abv: '38%',
    price: '169,00 RON',
    image: 'https://via.placeholder.com/150x200/C0A000/1a1214?text=Reposado+Selecto',
    description: 'Tequila reposado, maturată în butoaie, cu note de caramel și agave coaptă.'
  },
  {
    id: 8,
    name: 'Pinot Noir',
    category: 'Vin roșu',
    size: '750 ml',
    abv: '13%',
    price: '79,00 RON',
    image: 'https://via.placeholder.com/150x200/722F37/FFFFFF?text=Pinot+Noir',
    description: 'Pinot Noir echilibrat, cu note de cireșe negre, pământ și tanini fini.'
  },
];

export default products;
