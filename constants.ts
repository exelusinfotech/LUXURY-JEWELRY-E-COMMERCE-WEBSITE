import { Product, Category, Review } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  // --- Existing Items ---
  {
    id: '1',
    name: 'Ethereal Diamond Solitaire',
    price: 4500,
    category: Category.RINGS,
    description: 'A timeless solitaire ring featuring a 2.5 carat brilliant-cut diamond set in 18k white gold. The band is meticulously crafted to ensure maximum light reflection.',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1603561596112-0a132b72231d?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '18k White Gold',
      purity: 'VVS1',
      weight: '4.2g',
      stones: '2.5ct Diamond'
    },
    featured: true
  },
  {
    id: '2',
    name: 'Royal Sapphire Pendant',
    price: 3200,
    category: Category.NECKLACES,
    description: 'A deep blue sapphire surrounded by a halo of micro-pave diamonds. Hung on a delicate gold chain, this piece embodies royalty and grace.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '18k Yellow Gold',
      purity: 'VS2',
      weight: '6.5g',
      stones: 'Sapphire, Diamonds'
    },
    featured: true
  },
  {
    id: '3',
    name: 'Golden Serpent Bangle',
    price: 5800,
    category: Category.BRACELETS,
    description: 'Inspired by ancient mythology, this serpent bangle coils elegantly around the wrist. The eyes are set with emeralds for a captivating gaze.',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '22k Gold',
      purity: 'N/A',
      weight: '18g',
      stones: 'Emeralds'
    }
  },
  {
    id: '4',
    name: 'Celestial Drop Earrings',
    price: 2100,
    category: Category.EARRINGS,
    description: 'Cascading drops of gold and diamond that catch the light with every movement. Perfect for evening galas.',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '18k Rose Gold',
      purity: 'SI1',
      weight: '5.1g',
      stones: 'Diamonds'
    }
  },
  {
    id: '5',
    name: 'Eternal Vow Band',
    price: 1800,
    category: Category.BRIDAL,
    description: 'A symbol of unending love. This band features a continuous row of diamonds set in platinum.',
    images: [
      'https://images.unsplash.com/photo-1608608460677-48529e74652c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: 'Platinum',
      purity: 'VVS2',
      weight: '4.8g',
      stones: 'Diamonds'
    },
    featured: true
  },
  {
    id: '6',
    name: 'Crimson Phoenix Ruby Ring',
    price: 6200,
    category: Category.RINGS,
    description: 'A fiery Burmese ruby sits at the heart of this masterpiece, flanked by trillion-cut diamonds. A symbol of passion and power.',
    images: [
      'https://images.unsplash.com/photo-1589674591097-9e451a9c3b31?auto=format&fit=crop&q=80&w=1000', // Replaced with a more distinct colored gemstone ring
      'https://images.unsplash.com/photo-1603561596112-0a132b72231d?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '18k Rose Gold',
      purity: 'VS1',
      weight: '5.5g',
      stones: 'Ruby, Diamonds'
    },
    featured: true
  },
  {
    id: '7',
    name: 'Aurora Opal Necklace',
    price: 4800,
    category: Category.NECKLACES,
    description: 'Capturing the northern lights, this Australian black opal pendant flashes with electric blues and greens, suspended on a platinum chain.',
    images: [
      'https://images.unsplash.com/photo-1602751584552-8ba420552259?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: 'Platinum',
      purity: 'N/A',
      weight: '7.2g',
      stones: 'Black Opal'
    }
  },
  {
    id: '8',
    name: 'Noir Diamond Tennis Bracelet',
    price: 7500,
    category: Category.BRACELETS,
    description: 'A modern twist on a classic. This tennis bracelet features 5 carats of black diamonds set in black rhodium-plated gold for a sleek, mysterious look.',
    images: [
      'https://images.unsplash.com/photo-1505236273191-1dce846b92e7?auto=format&fit=crop&q=80&w=1000', // Replaced with a more abstract dark texture or jewelry
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '18k White Gold (Black Rhodium)',
      purity: 'AAA',
      weight: '12g',
      stones: 'Black Diamonds'
    }
  },
  {
    id: '9',
    name: 'Tahitian Pearl Drop Earrings',
    price: 2800,
    category: Category.EARRINGS,
    description: 'Lustrous exotic Tahitian pearls hang elegantly from a diamond-encrusted bail. Simple, sophisticated, and stunning.',
    images: [
      'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1630019852942-f89202989a51?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '18k White Gold',
      purity: 'High Luster',
      weight: '6g',
      stones: 'Tahitian Pearls'
    }
  },
  {
    id: '10',
    name: 'Majestic Marquise Bridal Set',
    price: 8900,
    category: Category.BRIDAL,
    description: 'A vintage-inspired marquise cut diamond ring paired with a matching contoured band. Heirloom quality for the modern bride.',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: 'Platinum',
      purity: 'VVS2',
      weight: '8.5g',
      stones: 'Diamonds'
    },
    featured: true
  },
  {
    id: '11',
    name: 'Emerald Empress Choker',
    price: 12000,
    category: Category.NECKLACES,
    description: 'Fit for royalty. A stunning array of Colombian emeralds and diamonds arranged in an intricate floral motif.',
    images: [
      'https://images.unsplash.com/photo-1617038224551-132045252837?auto=format&fit=crop&q=80&w=1000', // Kept, emerald necklace
      'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '18k Yellow Gold',
      purity: 'VS1',
      weight: '25g',
      stones: 'Emeralds, Diamonds'
    }
  },
  {
    id: '12',
    name: 'Geometric Gold Cuff',
    price: 3500,
    category: Category.BRACELETS,
    description: 'Architectural lines meet luxury. This broad gold cuff features hammered textures and a modern, open design.',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '24k Gold Plated',
      purity: 'N/A',
      weight: '45g',
      stones: 'None'
    }
  },
  {
    id: '13',
    name: 'Sapphire Halo Studs',
    price: 1950,
    category: Category.EARRINGS,
    description: 'Everyday luxury. Deep blue round sapphires surrounded by a halo of brilliant white diamonds.',
    images: [
      'https://images.unsplash.com/photo-1589674681640-d7a8e29a98db?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '14k White Gold',
      purity: 'SI1',
      weight: '3.0g',
      stones: 'Sapphire, Diamond'
    }
  },
  // --- New Items ---
  {
    id: '14',
    name: 'Midnight Onyx Signet',
    price: 2400,
    category: Category.RINGS,
    description: 'A statement of power and mystery. A smooth, flat-top black onyx stone set in a heavy 18k yellow gold brushed band.',
    images: [
      'https://images.unsplash.com/photo-1629224316810-9d8805b95076?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1596944924610-2e39ccf971cd?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '18k Yellow Gold',
      purity: 'Natural Stone',
      weight: '15g',
      stones: 'Black Onyx'
    }
  },
  {
    id: '15',
    name: 'Baroque Pearl Strand',
    price: 1800,
    category: Category.NECKLACES,
    description: 'Nature’s perfect imperfection. A strand of large, iridescent baroque freshwater pearls, finished with a 14k gold toggle clasp.',
    images: [
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1599643477877-53135375f27e?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '14k Gold Clasp',
      purity: 'Freshwater',
      weight: 'N/A',
      stones: 'Baroque Pearls'
    }
  },
  {
    id: '16',
    name: 'Aquamarine Tear Drops',
    price: 3100,
    category: Category.EARRINGS,
    description: 'Like capturing a drop of the ocean. These pear-cut aquamarines are suspended from a delicate diamond pavé huggie hoop.',
    images: [
      'https://images.unsplash.com/photo-1635767798638-3e2523026339?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1590548784585-643d2b9f2925?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: 'Platinum',
      purity: 'VVS',
      weight: '4g',
      stones: 'Aquamarine, Diamonds'
    }
  },
  {
    id: '17',
    name: 'Rose Gold Pave Link Bracelet',
    price: 5400,
    category: Category.BRACELETS,
    description: 'Industrial chic meets luxury. Oversized links crafted in 18k rose gold, with every other link fully encrusted in champagne diamonds.',
    images: [
      'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: '18k Rose Gold',
      purity: 'VS2',
      weight: '22g',
      stones: 'Champagne Diamonds'
    }
  },
  {
    id: '18',
    name: 'Vintage Estate Brooch',
    price: 4200,
    category: Category.CUSTOM,
    description: 'A one-of-a-kind estate piece from the 1920s. Art Deco design featuring sapphire geometry and old-mine cut diamonds.',
    images: [
      'https://images.unsplash.com/photo-1586104139863-74031d4572be?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      metal: 'Platinum',
      purity: 'Antique',
      weight: '14g',
      stones: 'Sapphire, Old Mine Diamonds'
    },
    featured: true
  }
];

export const MOCK_ORDERS = [
  {
    id: 'ORD-001',
    customerName: 'Eleanor Vance',
    date: '2024-05-15',
    total: 4500,
    status: 'Delivered',
    items: []
  },
  {
    id: 'ORD-002',
    customerName: 'Arthur Pym',
    date: '2024-05-18',
    total: 3200,
    status: 'Processing',
    items: []
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: '1',
    userName: 'Isabella R.',
    rating: 5,
    comment: 'Absolutely breathtaking. The sparkle on this diamond is unmatched. The customer service was also impeccable.',
    date: '2023-11-15'
  },
  {
    id: 'rev-2',
    productId: '1',
    userName: 'James T.',
    rating: 4,
    comment: 'Beautiful ring, though the sizing runs a tiny bit large. The packaging was luxurious.',
    date: '2023-12-02'
  },
  {
    id: 'rev-3',
    productId: '2',
    userName: 'Sophia L.',
    rating: 5,
    comment: 'The blue of this sapphire is deep and mesmerizing. It looks exactly like the photos, if not better.',
    date: '2024-01-20'
  },
  {
    id: 'rev-4',
    productId: '3',
    userName: 'Elena V.',
    rating: 5,
    comment: 'A true statement piece. I wore it to a gala and received so many compliments.',
    date: '2024-02-14'
  }
];