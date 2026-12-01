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

export const albums: { id: string; title: string; location: string; count: number; tone: string; image?: string }[] = [
  { id: 'edp-kolhapur-2026', title: 'Kolhapur EDP Invitation', location: 'Kolhapur · 30 November–5 December 2026', count: 1, tone: 'red', image: '/assets/events/EDPKolhapur30.11.2026.jpg' },
  { id: 'edp-pen-2026', title: 'Pen Workshop Invitation', location: 'Pen · 28 November 2026', count: 1, tone: 'gold', image: '/assets/events/EDPPen28.11.26.jpg' },
  { id: 'edp-pune-2026', title: 'Pune EDP Invitation', location: 'Pune · 30 November–5 December 2026', count: 1, tone: 'red', image: '/assets/events/EDPPune30.11.2026.jpg' },
  { id: 'handloom-house', title: 'Handloom House Inauguration', location: 'Mumbai · 2024', count: 28, tone: 'red' },
  { id: 'weaver-felicitation', title: 'Weaver Felicitation', location: 'Yeola · 2024', count: 42, tone: 'green' },
  { id: 'showroom-launch', title: 'Showroom Launch', location: 'Nagpur · 2023', count: 19, tone: 'indigo' },
  { id: 'paithani-expo', title: 'Paithani Expo', location: 'Pune · 2023', count: 36, tone: 'gold' },
  { id: 'team-meet', title: 'Staff & Team Meet', location: 'Aurangabad · 2023', count: 24, tone: 'sand' },
  { id: 'ministers-visit', title: "Minister's Visit", location: 'Mumbai · 2022', count: 18, tone: 'red' },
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
