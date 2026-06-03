export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'calientes' | 'frias' | 'reposteria';
  image: string;
  tags: string[];
  intensity?: number; // 1-5 scale for coffee strength
  sweetness?: number; // 1-5 scale for sweetness
}

export const CATEGORIES = [
  { id: 'calientes', name: 'Bebidas Calientes', description: 'El calor del hogar en cada taza' },
  { id: 'frias', name: 'Bebidas Frías / Cold Brew', description: 'Frescura intensa infusionada lentamente' },
  { id: 'reposteria', name: 'Repostería Artesanal', description: 'El complemento perfecto para tu noche' }
];

export const MENU_ITEMS: MenuItem[] = [
  // Cafés Calientes
  {
    id: 'espresso-luna',
    name: 'Espresso Nocturno',
    price: 45,
    description: 'Extracción pura y concentrada de granos seleccionados de Marcala, con notas intensas de cacao oscuro y crema sedosa.',
    category: 'calientes',
    image: 'https://images.unsplash.com/photo-151097252790b-af4f42d91dfa?auto=format&fit=crop&w=600&q=80',
    tags: ['Intenso', 'Sin Leche'],
    intensity: 5,
    sweetness: 1
  },
  {
    id: 'latte-crema',
    name: 'Latte de Luna Llena',
    price: 65,
    description: 'Espresso aterciopelado con leche vaporizada delicadamente, endulzado con un toque sutil de vainilla artesanal y canela.',
    category: 'calientes',
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&w=600&q=80',
    tags: ['Suave', 'Crema'],
    intensity: 2,
    sweetness: 3
  },
  {
    id: 'capuchino-velvet',
    name: 'Capuchino Terciopelo',
    price: 60,
    description: 'Perfecto balance de doble espresso, leche caliente y una densa y cremosa nube de espuma, espolvoreada con cacao de Copán.',
    category: 'calientes',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80',
    tags: ['Clásico', 'Equilibrado'],
    intensity: 3,
    sweetness: 2
  },
  {
    id: 'affogato-estelar',
    name: 'Affogato Estelar',
    price: 75,
    description: 'Un contraste mágico: una bola de helado artesanal de vainilla ahogada en un shot hirviente de nuestro espresso premium.',
    category: 'calientes',
    image: 'https://images.unsplash.com/photo-1594911774802-8822a707cbb3?auto=format&fit=crop&w=600&q=80',
    tags: ['Dulce', 'Postre'],
    intensity: 4,
    sweetness: 5
  },

  // Bebidas Frías
  {
    id: 'coldbrew-crema',
    name: 'Cold Brew Crema Salada',
    price: 70,
    description: 'Infusión en frío durante 18 horas, coronada con una densa crema dulce salada batida al instante. El favorito de la medianoche.',
    category: 'frias',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
    tags: ['Frío', 'Especialidad'],
    intensity: 4,
    sweetness: 3
  },
  {
    id: 'frape-luna-nueva',
    name: 'Frapé Luna Nueva',
    price: 80,
    description: 'Café premium licuado con hielo, leche condensada y jarabe artesanal de caramelo, decorado con crema batida y hilos de chocolate.',
    category: 'frias',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
    tags: ['Frío', 'Mucha Leche'],
    intensity: 2,
    sweetness: 5
  },
  {
    id: 'tonic-expresso',
    name: 'Espresso Tonic Nebulosa',
    price: 65,
    description: 'Agua tónica premium helada fusionada con un shot de espresso cítrico de Santa Bárbara, rodaja de deshidratada de naranja.',
    category: 'frias',
    image: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?auto=format&fit=crop&w=600&q=80',
    tags: ['Frío', 'Refrescante'],
    intensity: 3,
    sweetness: 2
  },

  // Repostería
  {
    id: 'croissant-almendra',
    name: 'Croissant de Almendra Nocturna',
    price: 55,
    description: 'Hojaldre crujiente de mantequilla pura, relleno con una delicada frangipane de almendras y cubierto de almendras laminadas tostadas.',
    category: 'reposteria',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    tags: ['Artesanal', 'Crujiente'],
    sweetness: 3
  },
  {
    id: 'cheesecake-luna',
    name: 'Tarta Luna de Queso y Café',
    price: 85,
    description: 'Suave tarta horneada de queso crema impregnada con reducción de cold brew moonfe, sobre base crujiente de galleta de chocolate.',
    category: 'reposteria',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
    tags: ['Dulce', 'Elegante'],
    sweetness: 4
  },
  {
    id: 'brownie-eclipse',
    name: 'Brownie Eclipse de Cacao',
    price: 50,
    description: 'Brownie denso y húmedo elaborado con cacao orgánico hondureño al 70%, nueces pecanas tostadas e hilos de sal marina fina.',
    category: 'reposteria',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    tags: ['Intenso', 'Chocolate'],
    sweetness: 4
  }
];
