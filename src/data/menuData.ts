import {
  BlogPost,
  CustomerReview,
  DeliveryZone,
  FaqItem,
  GalleryPhoto,
  MenuItem,
  PromoOffer,
} from '../types/menu';

export const RESTAURANT_INFO = {
  name: 'Pizza Paradise',
  tagline: 'Pizza · Pasta · Burger · Wraps',
  heroHeadlineTop: 'PIZZA',
  heroHeadlineAccent: 'PARADISE.',
  heroDescription:
    'Fresh, stone-baked pizzas, loaded wraps, crispy burgers, and cheesy baked pasta crafted to order for dine-in, takeaway, and fast doorstep delivery.',
  phone: '+92 300 1234567',
  email: 'info@pizzaparadise.pk',
  address: 'Main Boulevard, Faisalabad, Pakistan',
  hours: 'Daily 12:00 PM – 2:00 AM',
  heroImage: '/assets/aistudio/unnamed__2__29121081.jpg',
};

export const KITCHEN_IMAGE_OVEN =
  '/src/assets/images/stone_brick_oven_1798624715963.jpg';
export const KITCHEN_IMAGE_FEAST =
  '/src/assets/images/party_feast_table_1798624717727.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // Classic Pizzas (6 distinct pizzas)
  {
    id: 'special-ranch-pizza',
    name: 'Special Ranch Pizza',
    category: 'pizzas',
    badge: 'Best Seller',
    description:
      'Hand-stretched pan dough topped with marinated smoky chicken, green bell peppers, black olives, mozzarella, and our signature creamy ranch swirl.',
    priceUsd: 12.99,
    pricePkr: 1450,
    rating: 4.9,
    reviewCount: 128,
    image: '/assets/aistudio/unnamed__2__29121081.jpg',
    customizable: true,
    prepTime: '18 min',
    serves: 'Serves 2–3',
  },
  {
    id: 'olive-delight-pizza',
    name: 'Olive Delight Supreme',
    category: 'pizzas',
    badge: 'Top Rated',
    description:
      'Golden stone-baked crust loaded with tender chicken cubes, sliced button mushrooms, roasted black olives, crisp capsicum, and rich bubbling cheese.',
    priceUsd: 13.99,
    pricePkr: 1550,
    rating: 4.8,
    reviewCount: 96,
    image: '/assets/aistudio/unnamed__1__eec591ca.jpg',
    customizable: true,
    prepTime: '18 min',
    serves: 'Serves 2–3',
  },
  {
    id: 'pepperoni-cheese-pizza',
    name: 'Stone-Oven Pepperoni Pull',
    category: 'pizzas',
    badge: 'Hot',
    description:
      'Char-blistered stone-baked crust layered with crisp spiced beef pepperoni, roasted mushrooms, fresh basil, and double stretching mozzarella.',
    priceUsd: 14.49,
    pricePkr: 1620,
    rating: 4.9,
    reviewCount: 142,
    image: '/src/assets/images/pepperoni_cheese_pizza_1798624715103.jpg',
    customizable: true,
    prepTime: '17 min',
    serves: 'Serves 2–3',
  },
  {
    id: 'chicken-supreme-pizza',
    name: 'Chicken Supreme',
    category: 'pizzas',
    badge: 'Classic',
    description:
      'Spiced char-grilled chicken chunks layered over tangy herb tomato sauce, red onions, sweet peppers, and double mozzarella.',
    priceUsd: 11.99,
    pricePkr: 1350,
    rating: 4.8,
    reviewCount: 87,
    image: '/assets/aistudio/unnamed__1__eec591ca.jpg',
    imagePosition: 'object-center scale-105',
    customizable: true,
    prepTime: '16 min',
    serves: 'Serves 2',
  },
  {
    id: 'paradise-meat-feast',
    name: 'Paradise Ranch Feast',
    category: 'pizzas',
    badge: 'Chef Special',
    description:
      'Extra-loaded house favorite with double spiced chicken, crunchy onions, black olives, and double garlic ranch drizzle.',
    priceUsd: 14.99,
    pricePkr: 1690,
    rating: 4.9,
    reviewCount: 112,
    image: '/assets/aistudio/unnamed__2__29121081.jpg',
    imagePosition: 'object-center scale-105',
    customizable: true,
    prepTime: '20 min',
    serves: 'Serves 3–4',
  },
  {
    id: 'brick-oven-margherita',
    name: 'Ember Brick Margherita',
    category: 'pizzas',
    badge: 'Stone Baked',
    description:
      'Straight from our glowing brick hearth with crushed San Marzano style tomato sauce, buffalo mozzarella, and sweet garden basil.',
    priceUsd: 10.99,
    pricePkr: 1250,
    rating: 4.8,
    reviewCount: 79,
    image: '/src/assets/images/stone_brick_oven_1798624715963.jpg',
    customizable: true,
    prepTime: '15 min',
    serves: 'Serves 2',
  },

  // Bestseller Combos
  {
    id: 'wrap-combo',
    name: 'Stuffed Wrap Platter',
    category: 'combos',
    badge: 'Save 22%',
    discountLabel: 'Save 22%',
    originalPriceUsd: 13.99,
    originalPricePkr: 1550,
    includes: [
      '3 Stuffed Chicken Paratha Rolls',
      'Garlic Herb Mayo Dip',
      'Crispy Masala Fries Portion',
    ],
    description:
      'Three golden toasted chicken paratha rolls packed with creamy garlic chicken, fresh herbs, and served with signature mayo dip.',
    priceUsd: 10.99,
    pricePkr: 1190,
    rating: 4.9,
    reviewCount: 120,
    image: '/assets/aistudio/unnamed__8__13810769.jpg',
    customizable: false,
    prepTime: '14 min',
    serves: 'Serves 2',
  },
  {
    id: 'crown-burger-feast',
    name: 'Crown Burger Feast',
    category: 'combos',
    badge: 'Save 25%',
    discountLabel: 'Save 25%',
    originalPriceUsd: 17.99,
    originalPricePkr: 1990,
    includes: [
      'Oven-Baked Stuffed Crown Burger (4 Quarters)',
      'Crispy Golden Masala Fries Bucket',
      'House Garlic Ranch & Chili Mayo Dips',
    ],
    description:
      'Our signature oven-baked stuffed crown burger sliced into four generous quarters, paired with a full serving of crispy golden fries.',
    priceUsd: 13.49,
    pricePkr: 1490,
    rating: 4.8,
    reviewCount: 94,
    image: '/assets/aistudio/unnamed__4__25415244.jpg',
    customizable: false,
    prepTime: '16 min',
    serves: 'Serves 2–3',
  },
  {
    id: 'rolls-wings-combo',
    name: 'Rolls & Wings Combo',
    category: 'combos',
    badge: 'Save 20%',
    discountLabel: 'Save 20%',
    originalPriceUsd: 19.99,
    originalPricePkr: 2190,
    includes: [
      '2 Cheesy Baked Chicken Rolls',
      '8 Smoky Grilled BBQ Wings',
      'Loaded Golden Fries & Garlic Dip',
    ],
    description:
      'Cheesy baked chicken rolls served alongside smoky grilled BBQ wings and golden potato fries on one generous platter.',
    priceUsd: 15.99,
    pricePkr: 1750,
    rating: 4.9,
    reviewCount: 102,
    image: '/assets/aistudio/unnamed__3__19cc1690.jpg',
    customizable: false,
    prepTime: '18 min',
    serves: 'Serves 3',
  },
  {
    id: 'family-pizza-deal',
    name: 'Grand Party Table Feast',
    category: 'combos',
    badge: 'Save 30%',
    discountLabel: 'Save 30%',
    originalPriceUsd: 38.49,
    originalPricePkr: 4650,
    includes: [
      '2 Large Stone-Baked Pizzas',
      '12 Grilled BBQ Wings + 4 Chicken Wraps',
      'Cheesy Baked Lasagna Tray & Loaded Fries',
    ],
    description:
      'Two large stone-baked pizzas paired with smoky grilled BBQ wings, stuffed chicken wraps, baked lasagna, crispy fries, and house dips.',
    priceUsd: 26.99,
    pricePkr: 3250,
    rating: 5.0,
    reviewCount: 134,
    image: '/src/assets/images/party_feast_table_1798624717727.jpg',
    customizable: false,
    prepTime: '24 min',
    serves: 'Family of 5–6',
  },

  // Delicious Sides & Pasta
  {
    id: 'cheesy-baked-pasta',
    name: 'Baked Lasagna',
    category: 'sides',
    badge: 'Top Rated',
    description:
      'Oven-baked pasta layered with rich spiced sauce and bubbling golden mozzarella.',
    priceUsd: 6.99,
    pricePkr: 790,
    rating: 4.9,
    reviewCount: 74,
    image: '/assets/aistudio/unnamed__6__1de0510a.jpg',
    prepTime: '15 min',
    serves: 'Serves 1–2',
  },
  {
    id: 'creamy-alfredo-skillet',
    name: 'Chicken Alfredo Skillet',
    category: 'sides',
    badge: 'Chef Special',
    description:
      'Baked penne tossed in velvety garlic cream sauce, blistered cheese, char-grilled chicken breast, and two slices of herb garlic bread.',
    priceUsd: 8.49,
    pricePkr: 950,
    rating: 4.9,
    reviewCount: 109,
    image: '/src/assets/images/creamy_alfredo_pasta_1798624716863.jpg',
    prepTime: '16 min',
    serves: 'Serves 1–2',
  },
  {
    id: 'loaded-zinger-fries',
    name: 'Loaded Cheese & Zinger Fries',
    category: 'sides',
    badge: 'Hot',
    description:
      'Golden masala fries smothered in warm melted cheddar, crunchy crispy chicken bites, jalapeno slices, and smoky garlic mayo.',
    priceUsd: 5.99,
    pricePkr: 680,
    rating: 4.9,
    reviewCount: 116,
    image: '/src/assets/images/loaded_zinger_fries_1798624715953.jpg',
    prepTime: '12 min',
    serves: 'Serves 2',
  },
  {
    id: 'garlic-mayo-rolls',
    name: 'Garlic Rolls',
    category: 'sides',
    badge: 'Popular',
    description:
      'Warm baked tortilla rolls brushed with herb butter and creamy garlic dip.',
    priceUsd: 5.49,
    pricePkr: 590,
    rating: 4.8,
    reviewCount: 61,
    image: '/assets/aistudio/unnamed__8__13810769.jpg',
    prepTime: '12 min',
    serves: 'Serves 1–2',
  },

  // Tasty Snacks & Burgers
  {
    id: 'sesame-zinger-burger',
    name: 'Sesame Zinger Burger',
    category: 'snacks',
    badge: 'Hot',
    description: 'Crunchy golden fillet tucked inside a warm toasted sesame bun.',
    priceUsd: 5.99,
    pricePkr: 650,
    rating: 4.8,
    reviewCount: 83,
    image: '/assets/aistudio/unnamed__5__3fb67e4d.jpg',
    prepTime: '12 min',
    serves: 'Serves 1',
  },
  {
    id: 'bbq-grilled-wings',
    name: 'Grilled BBQ Wings',
    category: 'snacks',
    badge: 'Spicy',
    description:
      'Char-kissed spiced chicken wings glazed in smoky house barbecue sauce.',
    priceUsd: 6.49,
    pricePkr: 690,
    rating: 4.9,
    reviewCount: 91,
    image: '/assets/aistudio/unnamed__3__19cc1690.jpg',
    imagePosition: 'object-right',
    prepTime: '14 min',
    serves: 'Serves 1–2',
  },
  {
    id: 'stuffed-crown-bites',
    name: 'Crown Bites',
    category: 'snacks',
    badge: 'Top Rated',
    description:
      'Quartered baked chicken & cheese crown pockets served hot with fries.',
    priceUsd: 7.49,
    pricePkr: 820,
    rating: 4.8,
    reviewCount: 54,
    image: '/assets/aistudio/unnamed__4__25415244.jpg',
    imagePosition: 'object-left',
    prepTime: '14 min',
    serves: 'Serves 2',
  },
  {
    id: 'golden-french-fries',
    name: 'Crispy Masala Fries',
    category: 'snacks',
    badge: 'Value',
    description: 'Golden thick-cut potato fries dusted with house seasoning.',
    priceUsd: 3.99,
    pricePkr: 420,
    rating: 4.7,
    reviewCount: 68,
    image: '/assets/aistudio/unnamed__3__19cc1690.jpg',
    imagePosition: 'object-left',
    prepTime: '10 min',
    serves: 'Serves 1–2',
  },

];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'storefront-wide',
    title: 'Pizza Paradise Storefront',
    caption:
      'Illuminated main facade welcoming dine-in guests and takeaway orders every evening until 2 AM.',
    image: '/assets/aistudio/unnamed__7__4b0aa572.jpg',
    category: 'dining',
  },
  {
    id: 'dining-entrance',
    title: 'Warm Brick Dining Hall',
    caption:
      'Cozy brick-lined interior seating with fresh open-kitchen pizza aroma and family tables.',
    image: '/assets/aistudio/image_1cbc1f65.png',
    category: 'dining',
  },
  {
    id: 'celebration-lounge',
    title: 'Celebrations & Parties',
    caption:
      'Dedicated space for birthday gatherings, family feasts, and weekend get-togethers.',
    image: '/assets/aistudio/unnamed_0c1fa300.jpg',
    category: 'dining',
  },
  {
    id: 'stone-oven-action',
    title: 'Blazing Stone Deck Oven',
    caption:
      'Our open kitchen brick hearth baking fresh bubbling pizzas to golden perfection.',
    image: '/src/assets/images/stone_brick_oven_1798624715963.jpg',
    category: 'dining',
  },
  {
    id: 'ranch-pizza-gallery',
    title: 'Signature Ranch Swirl',
    caption:
      'Hand-stretched pan dough topped with marinated chicken, olives, capsicum, and creamy garlic ranch.',
    image: '/assets/aistudio/unnamed__2__29121081.jpg',
    category: 'pizzas',
  },
  {
    id: 'pepperoni-pull-gallery',
    title: 'Pepperoni & Cheese Pull',
    caption:
      'Char-blistered stone crust with crisp beef pepperoni, roasted mushrooms, and stretching mozzarella.',
    image: '/src/assets/images/pepperoni_cheese_pizza_1798624715103.jpg',
    category: 'pizzas',
  },
  {
    id: 'olive-supreme-gallery',
    title: 'Olive Delight Supreme',
    caption:
      'Balanced smoky chicken, sliced mushrooms, black olives, and fresh peppers straight from the stone deck.',
    image: '/assets/aistudio/unnamed__1__eec591ca.jpg',
    category: 'pizzas',
  },
  {
    id: 'party-feast-gallery',
    title: 'Family Celebration Table',
    caption:
      'Two large pizzas, crispy wings, stuffed wraps, baked lasagna, and dips served for group dining.',
    image: '/src/assets/images/party_feast_table_1798624717727.jpg',
    category: 'pizzas',
  },
  {
    id: 'alfredo-skillet-gallery',
    title: 'Chicken Alfredo Penne Skillet',
    caption:
      'Creamy oven-broiled pasta skillet served bubbling hot beside golden herb garlic bread.',
    image: '/src/assets/images/creamy_alfredo_pasta_1798624716863.jpg',
    category: 'pasta',
  },
  {
    id: 'loaded-fries-gallery',
    title: 'Loaded Cheese & Zinger Fries',
    caption:
      'Crisp golden masala fries layered with molten cheddar, fried chicken bites, and jalapeno slices.',
    image: '/src/assets/images/loaded_zinger_fries_1798624715953.jpg',
    category: 'pasta',
  },
  {
    id: 'crown-burger-gallery',
    title: 'Oven-Baked Crown Burger',
    caption:
      'Our quartered stuffed crown burger plated hot alongside seasoned fries.',
    image: '/assets/aistudio/unnamed__4__25415244.jpg',
    category: 'burgers',
  },
  {
    id: 'zinger-burger-gallery',
    title: 'Sesame Zinger Burger',
    caption:
      'Crunchy golden fillet tucked inside a toasted sesame bun with crisp lettuce and house mayo.',
    image: '/assets/aistudio/unnamed__5__3fb67e4d.jpg',
    category: 'burgers',
  },
];

export const PROMO_OFFERS: PromoOffer[] = [
  {
    id: 'offer-paradise20',
    code: 'PARADISE20',
    title: 'Pepperoni & Ranch Pizza Combo',
    subtitle: 'Valid on all orders above $12 or Rs. 1,200 across Faisalabad.',
    discountPercent: 20,
    minOrderUsd: 12,
    minOrderPkr: 1200,
    priceUsd: 11.49,
    pricePkr: 1290,
    originalPriceUsd: 14.49,
    originalPricePkr: 1620,
    includes: [
      'Large Stone-Baked Pizza + Garlic Fries',
      '20% Off Instant Code: PARADISE20',
    ],
    validUntil: 'Valid all week · Dine-In & Delivery',
    image: '/src/assets/images/pepperoni_cheese_pizza_1798624715103.jpg',
  },
  {
    id: 'offer-feast15',
    code: 'FEAST15',
    title: 'Grand Family & Wings Deal',
    subtitle:
      'Save instantly on Grand Party Table, Crown Burger Feast, and Wings Combos.',
    discountPercent: 25,
    minOrderUsd: 10,
    minOrderPkr: 1000,
    priceUsd: 24.99,
    pricePkr: 2990,
    originalPriceUsd: 32.99,
    originalPricePkr: 3950,
    includes: [
      '2 Large Pizzas + BBQ Wings + Garlic Rolls',
      'Apply FEAST15 for instant bundle savings',
    ],
    validUntil: 'Perfect for 4–6 Guests · Free Delivery',
    image: '/src/assets/images/party_feast_table_1798624717727.jpg',
  },
  {
    id: 'offer-pasta12',
    code: 'PASTA12',
    title: 'Alfredo Skillet & Zinger Fries',
    subtitle:
      'Treat yourself to Chicken Alfredo Skillet, Lasagna, or Loaded Zinger Fries.',
    discountPercent: 18,
    minOrderUsd: 7,
    minOrderPkr: 700,
    priceUsd: 10.99,
    pricePkr: 1250,
    originalPriceUsd: 13.49,
    originalPricePkr: 1520,
    includes: [
      'Chicken Alfredo Penne + Garlic Bread',
      'Loaded Cheddar Zinger Fries Tray',
    ],
    validUntil: 'Apply code PASTA12 at checkout',
    image: '/src/assets/images/creamy_alfredo_pasta_1798624716863.jpg',
  },
  {
    id: 'offer-night10',
    code: 'MIDNIGHT10',
    title: 'Late-Night Cravings Bundle',
    subtitle:
      'Order hot pizza, loaded fries, or stuffed wraps after 10 PM with free doorstep delivery.',
    discountPercent: 15,
    minOrderUsd: 8,
    minOrderPkr: 800,
    priceUsd: 8.99,
    pricePkr: 990,
    originalPriceUsd: 10.99,
    originalPricePkr: 1190,
    includes: [
      'Loaded Zinger Fries + 2 Chicken Wraps',
      'Free Midnight Express Delivery',
    ],
    validUntil: 'Daily 10 PM – 2 AM',
    image: '/src/assets/images/loaded_zinger_fries_1798624715953.jpg',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'stone-baked-crust',
    title: 'Why 48-Hour Cold Fermentation Makes Our Crust Unforgettable',
    category: 'Kitchen Craft',
    date: 'December 2026',
    readTime: '3 min read',
    excerpt:
      'Discover how slow cold fermentation creates light airy pockets and a blistered golden crust in our stone deck ovens.',
    content: [
      'Every great pizza begins long before toppings touch the sauce. At Pizza Paradise, our dough rests for up to 48 hours in temperature-controlled proofing trays so natural enzymes break down complex starches into subtle, savory flavor.',
      'When that rested dough meets our blazing stone deck oven, moisture flashes into steam inside tiny air pockets, giving you a crisp golden bottom without feeling heavy.',
      'Whether you choose our Special Ranch Pizza or Stone-Oven Pepperoni Pull, every slice holds its fold while staying tender inside.',
    ],
    image: '/src/assets/images/stone_brick_oven_1798624715963.jpg',
  },
  {
    id: 'signature-ranch-swirl',
    title: 'Behind the Swirl: Crafting Our House Garlic Ranch Sauce',
    category: 'Flavors',
    date: 'December 2026',
    readTime: '2 min read',
    excerpt:
      'How roasted garlic, fresh garden herbs, and buttermilk come together for our top-selling Special Ranch Pizza.',
    content: [
      'Our Special Ranch Pizza quickly became Faisalabad’s favorite thanks to the cool, herby richness balancing smoky spiced chicken and crisp green capsicum.',
      'Instead of bottled dressing, our kitchen whisks fresh buttermilk, crushed roasted garlic, cracked black pepper, and finely chopped parsley every morning.',
      'Applied in our signature golden swirl right out of the oven, it adds creamy contrast to bubbling mozzarella in every bite.',
    ],
    image: '/assets/aistudio/unnamed__2__29121081.jpg',
  },
  {
    id: 'alfredo-skillet-story',
    title: 'Oven-Baked Alfredo Skillet: Why Ceramic Roasting Matters',
    category: 'Chef Notes',
    date: 'December 2026',
    readTime: '3 min read',
    excerpt:
      'From slow-simmered garlic cream to golden cheddar blistering beside toasted herb garlic bread.',
    content: [
      'Great pasta shouldn’t sit lukewarm in a plastic tray. At Pizza Paradise, we finish our Chicken Alfredo Penne inside cast-style ceramic skillets under intense top heat.',
      'Char-grilled chicken fillets rest across a bubbling cream reduction while garlic herb bread toasts right beside the broiler.',
      'It arrives at your table or doorstep piping hot with crusty golden edges in every forkful.',
    ],
    image: '/src/assets/images/creamy_alfredo_pasta_1798624716863.jpg',
  },
  {
    id: 'family-celebrations',
    title: 'Hosting Birthdays & Family Gatherings at Pizza Paradise',
    category: 'Dining Hall',
    date: 'December 2026',
    readTime: '3 min read',
    excerpt:
      'From balloon-decorated family booths to sizzling platter combos, see how guests celebrate at our Main Boulevard dining hall.',
    content: [
      'Good food tastes even better when shared around a full table. Our warm brick dining hall on Main Boulevard was built with generous family booths and dedicated celebration corners.',
      'Pair our Grand Party Table Feast with Crown Burger Feasts and Cheesy Baked Lasagna for effortless group dining until 2:00 AM daily.',
      'Planning a birthday surprise? Visit our Catering page or Contact page to reserve your table in advance.',
    ],
    image: '/src/assets/images/party_feast_table_1798624717727.jpg',
  },
  {
    id: 'loaded-fries-craft',
    title: 'How We Layer Crispy Masala Fries So They Stay Crunchy',
    category: 'Sides & Snacks',
    date: 'December 2026',
    readTime: '2 min read',
    excerpt:
      'Double-blanched potatoes, spiced fried chicken bites, jalapenos, and drizzle placement secrets.',
    content: [
      'Nobody likes soggy loaded fries. We double-fry skin-on cut potatoes for a crisp exterior shell before dusting with house masala.',
      'Warm aged cheddar sauce, crunchy zinger bites, and fresh jalapeno rings are layered right before dispatch so every bite snaps.',
    ],
    image: '/src/assets/images/loaded_zinger_fries_1798624715953.jpg',
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Hamza Tariq',
    area: 'Peoples Colony, Faisalabad',
    rating: 5,
    dish: 'Special Ranch Pizza & Garlic Rolls',
    comment:
      'Ordered at 11:30 PM and received it steaming hot in 28 minutes. The ranch swirl and stone-baked crust beat every chain in town.',
    date: '2 days ago',
    image: '/assets/aistudio/unnamed__2__29121081.jpg',
  },
  {
    id: 'rev-2',
    author: 'Ayesha Kamran',
    area: 'D-Ground, Faisalabad',
    rating: 5,
    dish: 'Grand Party Table Feast',
    comment:
      'Booked their family hall for my brother’s birthday. All the pizzas, wings, and Alfredo pasta came out fresh together—zero delay!',
    date: '5 days ago',
    image: '/src/assets/images/party_feast_table_1798624717727.jpg',
  },
  {
    id: 'rev-3',
    author: 'Usman Raza',
    area: 'Madina Town, Faisalabad',
    rating: 5,
    dish: 'Chicken Alfredo Skillet',
    comment:
      'The ceramic baked Alfredo pasta with garlic bread is next level. Creamy sauce, generous grilled chicken, and super hygienic packaging.',
    date: '1 week ago',
    image: '/src/assets/images/creamy_alfredo_pasta_1798624716863.jpg',
  },
  {
    id: 'rev-4',
    author: 'Sana Farooq',
    area: 'Canal Road, Faisalabad',
    rating: 4,
    dish: 'Loaded Cheese & Zinger Fries',
    comment:
      'My kids love the Crown Burger Feast and Loaded Zinger Fries. Great portion sizes for the price.',
    date: '2 weeks ago',
    image: '/src/assets/images/loaded_zinger_fries_1798624715953.jpg',
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'zone-main',
    name: 'Main Boulevard & Kohinoor City',
    etaMinutes: '20 – 25 mins',
    freeThresholdUsd: 8,
    freeThresholdPkr: 800,
    status: 'Express Active',
  },
  {
    id: 'zone-dground',
    name: 'D-Ground & Peoples Colony',
    etaMinutes: '25 – 32 mins',
    freeThresholdUsd: 10,
    freeThresholdPkr: 1000,
    status: 'Express Active',
  },
  {
    id: 'zone-madina',
    name: 'Madina Town & Susan Road',
    etaMinutes: '28 – 35 mins',
    freeThresholdUsd: 10,
    freeThresholdPkr: 1000,
    status: 'Express Active',
  },
  {
    id: 'zone-canal',
    name: 'Canal Road & Eden Valley',
    etaMinutes: '32 – 40 mins',
    freeThresholdUsd: 12,
    freeThresholdPkr: 1200,
    status: 'Standard Active',
  },
  {
    id: 'zone-model',
    name: 'Model Town & Civil Lines',
    etaMinutes: '28 – 36 mins',
    freeThresholdUsd: 10,
    freeThresholdPkr: 1000,
    status: 'Express Active',
  },
  {
    id: 'zone-samanabad',
    name: 'Samanabad & Gulberg',
    etaMinutes: '35 – 42 mins',
    freeThresholdUsd: 12,
    freeThresholdPkr: 1200,
    status: 'Standard Active',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-halal',
    question: 'Are all meats and cheeses at Pizza Paradise 100% Halal?',
    answer:
      'Yes, 100%. Every cut of chicken, beef pepperoni, and dairy cheese used in our kitchen is sourced strictly from certified Halal suppliers in Pakistan and inspected daily.',
  },
  {
    id: 'faq-hours',
    question: 'What are your dine-in and delivery timings in Faisalabad?',
    answer:
      'Our Main Boulevard dining hall and delivery kitchen operate every single day from 12:00 PM noon until 2:00 AM late night.',
  },
  {
    id: 'faq-custom',
    question: 'Can I customize crust style, sauce, and toppings?',
    answer:
      'Yes! Use our Custom Pizza Builder page or click Customize on any classic pizza card to choose Regular, Large, or Family size along with Classic Pan, Thin Crust, or Cheese Stuffed edges.',
  },
  {
    id: 'faq-party',
    question: 'Do you accept birthday table bookings or large party catering?',
    answer:
      'Definitely. Visit our Party Catering page to calculate an instant package quote for 10 to 60+ guests, or reserve family booths in our warm brick dining hall.',
  },
];

export function formatPrice(
  usd: number,
  pkr: number,
  currency: 'USD' | 'PKR'
): string {
  if (currency === 'PKR') {
    return `Rs. ${Math.round(pkr).toLocaleString('en-PK')}`;
  }
  return `$${usd.toFixed(2)}`;
}
