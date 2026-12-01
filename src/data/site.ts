export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Our Weavers', href: '/weavers' },
  { label: 'Handloom', href: '/store', dropdown: ['Paithani', 'Karvat Kathi', 'Ghongadi', 'Himroo', 'Tussar Silk'] },
  { label: 'Support', href: '/support' },
  { label: 'Showrooms', href: '/showrooms' },
  { label: 'Albums', href: '/albums' },
];

export const ministers = [
  { name: 'Shri. Devendra Fadnavis', role: 'Hon’ble Chief Minister of Maharashtra', initials: 'DF', tone: 'red', image: 'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2023/06/2023062626.jpg' },
  { name: 'Shri. Eknath Shinde', role: 'Hon’ble Deputy Chief Minister', initials: 'ES', tone: 'green', image: 'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2023/06/2023062631.jpg' },
  { name: 'Smt. Sunetra Ajit Pawar', role: 'Hon’ble Deputy Chief Minister', initials: 'SP', tone: 'gold', image: 'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2026/02/20260205628190091.jpg' },
  { name: 'Shri. Sanjay Savkare', role: 'Hon’ble Minister (Textiles)', initials: 'SS', tone: 'indigo', image: '/assets/events/Shri.SanjaySavkare.jpg' },
  { name: 'Smt. Shaila A., I.A.S', role: 'Secretary (Textiles)', initials: 'SA', tone: 'sand', image: 'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2026/07/20260730767750968.jpg' },
];

export const textileImages = [
  'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2024/12/202412312009805517.jpg',
  'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2024/12/20241231758212495.jpg',
  'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/2024/12/20241231114366130.jpg',
  'https://cdnbbsr.s3waas.gov.in/s33937230de3c8041e4da6ac3246a888e8/uploads/bfi_thumb/20250811452800734-scaled-ra3nsc15hx8y6sed4uge0zb2z9fi5osiaqoha1n738.jpg',
];

export const artisanStories = [
  { title: 'A patient rhythm in Yeola', craft: 'Paithani · Nashik district', body: 'A traditional border takes time, focus and a deep knowledge of colour. This demo story is ready for the co-operative’s own words.', image: textileImages[0], note: 'Demo story · profile to be confirmed' },
  { title: 'The warmth of Dhule', craft: 'Ghongadi · Dhule district', body: 'Natural wool, strong hands and a weave shaped by the pastoral life of the region.', image: textileImages[1], note: 'Demo story · profile to be confirmed' },
  { title: 'A new chapter for handloom', craft: 'Cotton · Solapur district', body: 'Modern everyday pieces can carry the same care as an heirloom, when the maker stays at the centre.', image: textileImages[2], note: 'Demo story · profile to be confirmed' },
];

export const districts = ['All districts', 'Nashik', 'Solapur', 'Dhule', 'Aurangabad', 'Nagpur', 'Gadchiroli', 'Pune', 'Mumbai'];

export type Album = {
  id: string;
  title: string;
  location: string;
  count: number;
  tone: string;
  kind: 'photos' | 'invitation';
  image: string;
  photos: { src: string; alt: string }[];
  source: string;
};

// MAHATEX archive photographs are illustrative references for these themed demo albums.
export const albums: Album[] = [
  {"id": "handloom-house", "title": "Handloom House Inauguration", "location": "MAHATEX archive · reference photographs", "count": 3, "tone": "red", "kind": "photos", "image": "/assets/albums/showroom-ribbon.webp", "photos": [{"src": "/assets/albums/showroom-ribbon.webp", "alt": "Ribbon cutting at a MAHATEX showroom opening"}, {"src": "/assets/albums/showroom-entrance.webp", "alt": "Decorated entrance to the MAHATEX showroom"}, {"src": "/assets/albums/showroom-team.webp", "alt": "MAHATEX team gathered at the showroom opening"}], "source": "https://mahatexhandloom.com/"},
  {"id": "weaver-felicitation", "title": "Weaver Felicitation", "location": "MAHATEX archive · reference photographs", "count": 3, "tone": "green", "kind": "photos", "image": "/assets/albums/felicitation-shawl.webp", "photos": [{"src": "/assets/albums/felicitation-shawl.webp", "alt": "Shawl presentation at a MAHATEX exhibition felicitation"}, {"src": "/assets/albums/felicitation.webp", "alt": "A guest honoured at the MAHATEX exhibition"}, {"src": "/assets/albums/exhibition-team.webp", "alt": "MAHATEX exhibition participants and organisers"}], "source": "https://mahatexhandloom.com/"},
  {"id": "showroom-launch", "title": "Showroom Launch", "location": "MAHATEX archive · reference photographs", "count": 3, "tone": "indigo", "kind": "photos", "image": "/assets/albums/showroom-entrance.webp", "photos": [{"src": "/assets/albums/showroom-entrance.webp", "alt": "MAHATEX showroom decorated for its opening"}, {"src": "/assets/albums/showroom-ribbon.webp", "alt": "MAHATEX showroom ribbon-cutting ceremony"}, {"src": "/assets/albums/showroom-textiles.webp", "alt": "Visitors viewing sarees inside the MAHATEX showroom"}], "source": "https://mahatexhandloom.com/"},
  {"id": "paithani-expo", "title": "Paithani Expo", "location": "MAHATEX archive · reference photographs", "count": 3, "tone": "gold", "kind": "photos", "image": "/assets/albums/textile-exhibition.webp", "photos": [{"src": "/assets/albums/textile-exhibition.webp", "alt": "Sarees on display at a MAHATEX textile exhibition"}, {"src": "/assets/albums/handloom-exhibition.webp", "alt": "Visitors at the MAHATEX handloom exhibition stall"}, {"src": "/assets/albums/showroom-textiles.webp", "alt": "A saree being displayed to MAHATEX showroom visitors"}], "source": "https://mahatexhandloom.com/"},
  {"id": "team-meet", "title": "Staff & Team Meet", "location": "MAHATEX archive · reference photographs", "count": 2, "tone": "sand", "kind": "photos", "image": "/assets/albums/showroom-team.webp", "photos": [{"src": "/assets/albums/showroom-team.webp", "alt": "MAHATEX staff and guests gathered for a group photograph"}, {"src": "/assets/albums/handloom-day-team.webp", "alt": "MAHATEX team and guests at a handloom day event"}], "source": "https://mahatexhandloom.com/"},
  {"id": "ministers-visit", "title": "Minister's Visit", "location": "MAHATEX archive · reference photographs", "count": 2, "tone": "red", "kind": "photos", "image": "/assets/albums/showroom-textiles.webp", "photos": [{"src": "/assets/albums/showroom-textiles.webp", "alt": "An official viewing textiles during a MAHATEX showroom visit"}, {"src": "/assets/albums/showroom-ribbon.webp", "alt": "Guests and officials at a MAHATEX showroom opening"}], "source": "https://mahatexhandloom.com/"},
  {"id": "edp-kolhapur-2026", "title": "Kolhapur EDP Invitation", "location": "Kolhapur · 30 November–5 December 2026", "count": 1, "tone": "red", "kind": "invitation", "image": "/assets/events/EDPKolhapur30.11.2026.jpg", "photos": [{"src": "/assets/events/EDPKolhapur30.11.2026.jpg", "alt": "Kolhapur EDP Invitation"}], "source": "https://mahatexhandloom.com/"},
  {"id": "edp-pen-2026", "title": "Pen Workshop Invitation", "location": "Pen · 28 November 2026", "count": 1, "tone": "red", "kind": "invitation", "image": "/assets/events/EDPPen28.11.26.jpg", "photos": [{"src": "/assets/events/EDPPen28.11.26.jpg", "alt": "Pen Workshop Invitation"}], "source": "https://mahatexhandloom.com/"},
  {"id": "edp-pune-2026", "title": "Pune EDP Invitation", "location": "Pune · 30 November–5 December 2026", "count": 1, "tone": "red", "kind": "invitation", "image": "/assets/events/EDPPune30.11.2026.jpg", "photos": [{"src": "/assets/events/EDPPune30.11.2026.jpg", "alt": "Pune EDP Invitation"}], "source": "https://mahatexhandloom.com/"}
];

export const pillars = [
  { title: 'Market access', body: 'We bring exceptional handloom work from Maharashtra’s looms to more homes, stores and new audiences.', icon: 'store' },
  { title: 'Weaver support', body: 'We work alongside co-operatives and artisans so traditional skills can become sustainable livelihoods.', icon: 'users' },
  { title: 'Heritage preservation', body: 'Every weave carries a story. We help protect those stories while making them part of everyday life.', icon: 'landmark' },
];

export const translations = {
  en: { code: 'EN', search: 'Search sarees, weavers…', shop: 'Shop handloom', support: 'For weavers', leadership: 'Our leadership', albums: 'Inauguration album', store: 'Top picks from the store', pillars: 'What we do' },
  hi: { code: 'HI', search: 'साड़ियाँ, बुनकर खोजें…', shop: 'हथकरघा खरीदें', support: 'बुनकरों के लिए', leadership: 'हमारा नेतृत्व', albums: 'उद्घाटन एल्बम', store: 'स्टोर की पसंद', pillars: 'हम क्या करते हैं' },
  mr: { code: 'MR', search: 'साड्या, विणकर शोधा…', shop: 'हातमाग खरेदी करा', support: 'विणकरांसाठी', leadership: 'आमचे नेतृत्व', albums: 'उद्घाटन अल्बम', store: 'स्टोअरमधील निवडक', pillars: 'आमचे कार्य' },
};

export type Language = keyof typeof translations;
