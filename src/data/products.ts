export type ProductCategory = 'Paithani' | 'Karvat Kathi' | 'Ghongadi' | 'Himroo' | 'Tussar Silk' | 'Cotton';

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  fabric: 'Silk' | 'Cotton' | 'Wool';
  region: string;
  district: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  badge?: 'Bestseller' | 'New' | 'Limited';
  stock: boolean;
  tone: string;
  accent: string;
  imageLabel: string;
  image?: string;
  description: string;
  specs: { label: string; value: string }[];
};

type ProductSeed = Omit<Product, 'id' | 'price' | 'mrp' | 'rating' | 'reviews' | 'tone' | 'accent' | 'imageLabel' | 'image' | 'district' | 'specs'> & {
  basePrice: number;
  shade: string;
};

const seeds: ProductSeed[] = [
  { name: 'Peacock Zari Paithani Silk Saree', category: 'Paithani', fabric: 'Silk', region: 'Yeola', basePrice: 18990, badge: 'Bestseller', stock: true, description: 'A luminous handwoven Paithani with the signature peacock pallu and delicate zari work.', shade: 'peacock' },
  { name: 'Karvat Kathi Heritage Cotton Saree', category: 'Karvat Kathi', fabric: 'Cotton', region: 'Solapur', basePrice: 5490, badge: 'New', stock: true, description: 'A crisp everyday drape with bold border geometry inspired by the Deccan.', shade: 'turmeric' },
  { name: 'Ghongadi Natural Wool Throw', category: 'Ghongadi', fabric: 'Wool', region: 'Dhule', basePrice: 3490, badge: 'Bestseller', stock: true, description: 'Warm, durable and deeply rooted in pastoral Maharashtra, woven in undyed wool.', shade: 'earth' },
  { name: 'Himroo Moonlight Shawl', category: 'Himroo', fabric: 'Silk', region: 'Aurangabad', basePrice: 7990, badge: 'Limited', stock: true, description: 'A soft Himroo shawl with a quiet sheen and a pattern drawn from palace archives.', shade: 'indigo' },
  { name: 'Indrayani Tussar Silk Saree', category: 'Tussar Silk', fabric: 'Silk', region: 'Nagpur', basePrice: 12490, badge: 'New', stock: true, description: 'Natural tussar texture meets a modern indigo border in this graceful occasion saree.', shade: 'indigo' },
  { name: 'Warli Bloom Handspun Cotton Dress', category: 'Cotton', fabric: 'Cotton', region: 'Gadchiroli', basePrice: 2890, badge: 'New', stock: true, description: 'Breathable handspun cotton with a subtle folk-inspired print for easy days.', shade: 'forest' },
  { name: 'Ajanta Lotus Paithani Dupatta', category: 'Paithani', fabric: 'Silk', region: 'Yeola', basePrice: 6990, stock: true, description: 'An heirloom-ready silk dupatta finished with a lotus-inspired zari edge.', shade: 'lotus' },
  { name: 'Deccan Lines Karvat Kathi Stole', category: 'Karvat Kathi', fabric: 'Cotton', region: 'Solapur', basePrice: 2190, stock: true, description: 'Lightweight cotton stole with hand-finished edges and an architectural stripe.', shade: 'turmeric' },
  { name: 'Sahyadri Mist Tussar Shawl', category: 'Tussar Silk', fabric: 'Silk', region: 'Nagpur', basePrice: 6290, stock: false, description: 'A softly textured tussar layer inspired by mist over the Sahyadri ranges.', shade: 'forest' },
  { name: 'Ghongadi Earthbound Floor Rug', category: 'Ghongadi', fabric: 'Wool', region: 'Dhule', basePrice: 4990, stock: true, description: 'A considered accent for contemporary homes, made with sturdy natural wool.', shade: 'earth' },
];

const productImages = [
  'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2024/12/202412312009805517.jpg',
  'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2024/12/20241231758212495.jpg',
  'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2024/12/20241231114366130.jpg',
  'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/bfi_thumb/20250811452800734-scaled-ra3nsc15hx8y6sed4uge0zb2z9fi5osiaqoha1n738.jpg',
];

const districtByRegion: Record<string, string> = {
  Yeola: 'Nashik', Solapur: 'Solapur', Dhule: 'Dhule', Aurangabad: 'Aurangabad', Nagpur: 'Nagpur', Gadchiroli: 'Gadchiroli', Pune: 'Pune', Mumbai: 'Mumbai',
};

const palettes: Record<string, [string, string]> = {
  peacock: ['#0f7776', '#e3ae38'],
  turmeric: ['#d88a2a', '#f3d98b'],
  earth: ['#6c5141', '#d0b197'],
  indigo: ['#334f8d', '#a7c2e9'],
  forest: ['#2b705c', '#d0e1bd'],
  lotus: ['#a64c5b', '#f0b6ac'],
};

export const products: Product[] = Array.from({ length: 30 }, (_, index) => {
  const seed = seeds[index % seeds.length];
  const variation = Math.floor(index / seeds.length);
  const [tone, accent] = palettes[seed.shade];
  const price = seed.basePrice + variation * 740 + (index % 3) * 180;
  return {
    id: `${seed.category.toLowerCase().replace(/ /g, '-')}-${index + 1}`,
    name: variation === 0 ? seed.name : `${seed.name} · ${['Sahyadri Edit', 'Monsoon Edit', 'Heritage Edit'][variation - 1] || 'Signature Edit'}`,
    category: seed.category,
    fabric: seed.fabric,
    region: seed.region,
    district: districtByRegion[seed.region] ?? seed.region,
    price,
    mrp: Math.round(price * 1.18),
    rating: Number((4.4 + ((index * 7) % 6) / 10).toFixed(1)),
    reviews: 18 + index * 7,
    badge: seed.badge,
    stock: seed.stock || index % 4 !== 0,
    tone,
    accent,
    imageLabel: seed.category,
    image: productImages[index % productImages.length],
    description: seed.description,
    specs: [
      { label: 'Craft', value: seed.category },
      { label: 'Fabric', value: seed.fabric },
      { label: 'Origin', value: seed.region },
      { label: 'Weave', value: 'Handwoven · Handloom Mark' },
      { label: 'Care', value: seed.fabric === 'Wool' ? 'Dry clean only' : 'Gentle hand wash' },
    ],
  };
});

export const getProduct = (id: string) => products.find((product) => product.id === id) ?? products[0];
