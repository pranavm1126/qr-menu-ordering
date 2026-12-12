export const RESTAURANT_INFO = {
  name: 'Saffron & Oak',
  tagline: 'Wood-Fired Bistro & Craft Kitchen',
  currency: '$',
};

export const DIETARY_FILTERS = [
  { id: 'all', label: 'All Dishes' },
  { id: 'chefs-pick', label: "Chef's Pick" },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'gluten-free', label: 'Gluten-Free' },
  { id: 'spicy', label: 'Spicy' },
];

export const CATEGORIES = [
  { id: 'specials', name: "Chef's Specials", subtitle: 'Seasonal plates straight from the hearth' },
  { id: 'small-plates', name: 'Small Plates', subtitle: 'Crafted for sharing across the table' },
  { id: 'mains', name: 'Wood-Fired Mains', subtitle: 'Charred over white oak & aromatic herbs' },
  { id: 'pasta', name: 'Artisan Pasta', subtitle: 'Hand-rolled daily with heirloom semolina' },
  { id: 'drinks', name: 'Craft Drinks', subtitle: 'House botanicals, spritzes & cold brews' },
  { id: 'desserts', name: 'Desserts', subtitle: 'Warm finishes & plated sweets' },
];

export const MENU_ITEMS = [
  {
    id: 'truffle-burrata',
    categoryId: 'specials',
    name: 'Charred Peach & Burrata',
    description:
      'Creamy Pugliese burrata, oak-grilled stone fruit, aged balsamic glaze, toasted pistachio dukkah, and sourdough crostini.',
    price: 16.5,
    prepTime: '10–12 min',
    tags: ['vegetarian', 'chefs-pick'],
    calories: 420,
    emoji: '🍑',
    gradient: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'bread-choice',
        title: 'Bread Pairing',
        options: [
          { id: 'sourdough', label: 'Grilled Sourdough Crostini', priceDelta: 0 },
          { id: 'gf-crackers', label: 'Gluten-Free Seed Crackers', priceDelta: 1.5 },
        ],
      },
      {
        id: 'extras',
        title: 'Optional Additions',
        options: [
          { id: 'prosciutto', label: 'Prosciutto di Parma', priceDelta: 4.5 },
          { id: 'truffle-honey', label: 'Black Truffle Honey', priceDelta: 2.5 },
        ],
      },
    ],
  },
  {
    id: 'wagyu-flatbread',
    categoryId: 'specials',
    name: 'Smoked Brisket Flatbread',
    description:
      'Blistered hearth-baked dough, 12-hour smoked beef brisket, caramelized shallots, smoked provolone, and pickled Fresno chili.',
    price: 21.0,
    prepTime: '14–16 min',
    tags: ['chefs-pick', 'spicy'],
    calories: 690,
    emoji: '🫓',
    gradient: 'linear-gradient(135deg, #fecaca 0%, #dc2626 100%)',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'crust',
        title: 'Dough Style',
        options: [
          { id: 'classic', label: 'Heritage Sourdough Crust', priceDelta: 0 },
          { id: 'cauliflower', label: 'Cauliflower GF Crust', priceDelta: 2.5 },
        ],
      },
      {
        id: 'heat',
        title: 'Chili Finish',
        options: [
          { id: 'mild', label: 'Light Pickled Chili', priceDelta: 0 },
          { id: 'fiery', label: 'Extra Calabrian Chili Oil', priceDelta: 1.0 },
        ],
      },
    ],
  },
  {
    id: 'crispy-cauliflower',
    categoryId: 'small-plates',
    name: 'Harissa Cauliflower Bites',
    description:
      'Crispy roasted florets tossed in smoky rose harissa, whipped tahini crema, pomegranate seeds, and fresh mint.',
    price: 13.0,
    prepTime: '10–12 min',
    tags: ['vegan', 'vegetarian', 'gluten-free', 'spicy'],
    calories: 340,
    emoji: '🥦',
    gradient: 'linear-gradient(135deg, #fed7aa 0%, #ea580c 100%)',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'spice-level',
        title: 'Spice Levels',
        options: [
          { id: 'gentle', label: 'Gentle Warmth', priceDelta: 0 },
          { id: 'medium', label: 'Bistro Standard', priceDelta: 0 },
          { id: 'hot', label: 'Extra Harissa Glaze', priceDelta: 0.75 },
        ],
      },
      {
        id: 'dip',
        title: 'Extra Dips',
        options: [
          { id: 'tahini', label: 'Extra Lemon Tahini', priceDelta: 1.5 },
          { id: 'zhug', label: 'Herb Zhug Sauce', priceDelta: 1.5 },
        ],
      },
    ],
  },
  {
    id: 'truffle-fries',
    categoryId: 'small-plates',
    name: 'Rosemary Truffle Frites',
    description:
      'Twice-cooked Kennebec fries, aged Parmigiano-Reggiano, crispy rosemary needles, and roasted garlic aioli.',
    price: 10.5,
    prepTime: '8–10 min',
    tags: ['vegetarian', 'gluten-free'],
    calories: 480,
    emoji: '🍟',
    gradient: 'linear-gradient(135deg, #fef08a 0%, #ca8a04 100%)',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'size',
        title: 'Portion Sizes',
        options: [
          { id: 'regular', label: 'Table Share (Regular)', priceDelta: 0 },
          { id: 'large', label: 'Feast Bowl (Large)', priceDelta: 4.0 },
        ],
      },
    ],
  },
  {
    id: 'tuna-crudo',
    categoryId: 'small-plates',
    name: 'Yuzu Yellowfin Crudo',
    description:
      'Sashimi-grade ahi tuna, chilled yuzu ponzu, shaved avocado, toasted sesame oil, and crisp lotus root chips.',
    price: 18.0,
    prepTime: '8–10 min',
    tags: ['gluten-free', 'chefs-pick'],
    calories: 290,
    emoji: '🐟',
    gradient: 'linear-gradient(135deg, #bae6fd 0%, #0284c7 100%)',
    image:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'addons',
        title: 'Optional Additions',
        options: [
          { id: 'avocado', label: 'Extra Sliced Avocado', priceDelta: 3.0 },
          { id: 'jalapeno', label: 'Fresh Serrano Slices', priceDelta: 0.5 },
        ],
      },
    ],
  },
  {
    id: 'herb-chicken',
    categoryId: 'mains',
    name: 'Oak-Roasted Half Chicken',
    description:
      'Pasture-raised chicken marinated 24h in lemon, thyme & garlic, served over charred broccolini and saffron jus.',
    price: 26.0,
    prepTime: '18–22 min',
    tags: ['gluten-free', 'chefs-pick'],
    calories: 640,
    emoji: '🍗',
    gradient: 'linear-gradient(135deg, #fed7aa 0%, #c2410c 100%)',
    image:
      'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'side',
        title: 'Side Choices',
        options: [
          { id: 'mash', label: 'Whipped Olive Oil Potato Purée', priceDelta: 0 },
          { id: 'greens', label: 'Charred Baby Gem Salad', priceDelta: 0 },
          { id: 'polenta', label: 'Creamy Parmesan Polenta', priceDelta: 2.0 },
        ],
      },
    ],
  },
  {
    id: 'cedar-salmon',
    categoryId: 'mains',
    name: 'Miso-Glazed King Salmon',
    description:
      'Wild king salmon roasted on cedar plank, white miso tare, baby bok choy, ginger-scallion rice, and furikake.',
    price: 29.5,
    prepTime: '16–20 min',
    tags: ['gluten-free'],
    calories: 610,
    emoji: '🍣',
    gradient: 'linear-gradient(135deg, #fbcfe8 0%, #e11d48 100%)',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'doneness',
        title: 'Preparation',
        options: [
          { id: 'med-rare', label: 'Medium-Rare (Chef Recommended)', priceDelta: 0 },
          { id: 'medium', label: 'Medium', priceDelta: 0 },
          { id: 'well', label: 'Cooked Through', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'harvest-bowl',
    categoryId: 'mains',
    name: 'Ember Roasted Harvest Bowl',
    description:
      'Forbidden black rice, maple-roasted delicata squash, crispy chickpeas, avocado, pickled red cabbage, and green goddess.',
    price: 18.5,
    prepTime: '12–15 min',
    tags: ['vegan', 'vegetarian', 'gluten-free'],
    calories: 510,
    emoji: '🥗',
    gradient: 'linear-gradient(135deg, #bbf7d0 0%, #16a34a 100%)',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'protein',
        title: 'Protein Additions',
        options: [
          { id: 'tofu', label: 'Crispy Sesame Tofu', priceDelta: 4.0 },
          { id: 'halloumi', label: 'Grilled Halloumi', priceDelta: 5.0 },
          { id: 'chicken', label: 'Sliced Herb Chicken', priceDelta: 6.0 },
        ],
      },
    ],
  },
  {
    id: 'saffron-tagliatelle',
    categoryId: 'pasta',
    name: 'Saffron Crab Tagliatelle',
    description:
      'Fresh saffron egg pasta, sweet Dungeness crab, Meyer lemon butter, roasted garlic, pangrattato, and basil.',
    price: 27.0,
    prepTime: '14–18 min',
    tags: ['chefs-pick'],
    calories: 670,
    emoji: '🍝',
    gradient: 'linear-gradient(135deg, #fef08a 0%, #d97706 100%)',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'pasta-type',
        title: 'Pasta Options',
        options: [
          { id: 'fresh-egg', label: 'House Saffron Tagliatelle', priceDelta: 0 },
          { id: 'gf-penne', label: 'Gluten-Free Corn Penne', priceDelta: 2.0 },
        ],
      },
      {
        id: 'finish',
        title: 'Optional Additions',
        options: [
          { id: 'extra-crab', label: 'Extra Crab Meat', priceDelta: 7.0 },
          { id: 'chili-flakes', label: 'Crushed Calabrian Chili', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'wild-mushroom-rigatoni',
    categoryId: 'pasta',
    name: 'Wild Mushroom Rigatoni',
    description:
      'Bronze-die rigatoni, roasted chanterelles & cremini, thyme cream emulsion, aged pecorino, and cracked black pepper.',
    price: 22.0,
    prepTime: '14–16 min',
    tags: ['vegetarian'],
    calories: 620,
    emoji: '🍄',
    gradient: 'linear-gradient(135deg, #e7e5e4 0%, #78716c 100%)',
    image:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'cheese',
        title: 'Cheese Options',
        options: [
          { id: 'pecorino', label: 'Aged Pecorino Romano', priceDelta: 0 },
          { id: 'vegan-parm', label: 'House Cashew Parm (Vegan)', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'yuzu-spritz',
    categoryId: 'drinks',
    name: 'Yuzu Rosemary Spritz',
    description:
      'Japanese yuzu juice, botanical zero-proof aperitivo, sparkling mineral water, and torched rosemary sprig.',
    price: 8.5,
    prepTime: '3–5 min',
    tags: ['vegan', 'vegetarian', 'gluten-free'],
    calories: 85,
    emoji: '🍹',
    gradient: 'linear-gradient(135deg, #fef08a 0%, #84cc16 100%)',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [],
  },
  {
    id: 'espresso-tonic',
    categoryId: 'drinks',
    name: 'Blood Orange Espresso Tonic',
    description:
      'Double-shot Ethiopian espresso floated over artisanal blood orange tonic and expressed orange peel.',
    price: 7.0,
    prepTime: '3–5 min',
    tags: ['vegan', 'vegetarian', 'gluten-free'],
    calories: 65,
    emoji: '☕',
    gradient: 'linear-gradient(135deg, #fed7aa 0%, #9a3412 100%)',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'roast',
        title: 'Espresso Options',
        options: [
          { id: 'single-origin', label: 'House Single-Origin', priceDelta: 0 },
          { id: 'decaf', label: 'Swiss Water Decaf', priceDelta: 0 },
          { id: 'extra-shot', label: 'Extra Espresso Shot', priceDelta: 1.75 },
        ],
      },
    ],
  },
  {
    id: 'burnt-cheesecake',
    categoryId: 'desserts',
    name: 'Basque Burnt Cheesecake',
    description:
      'Caramelized crust with a velvety vanilla-bean custard center, macerated blackberries, and sea salt.',
    price: 12.0,
    prepTime: '5–7 min',
    tags: ['vegetarian', 'gluten-free', 'chefs-pick'],
    calories: 460,
    emoji: '🍰',
    gradient: 'linear-gradient(135deg, #fde68a 0%, #b45309 100%)',
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [
      {
        id: 'topping',
        title: 'Accompaniments',
        options: [
          { id: 'espresso-caramel', label: 'Warm Espresso Caramel', priceDelta: 1.5 },
          { id: 'chantilly', label: 'Whipped Crème Fraîche', priceDelta: 1.0 },
        ],
      },
    ],
  },
  {
    id: 'olive-oil-cake',
    categoryId: 'desserts',
    name: 'Citrus Olive Oil Cake',
    description:
      'Tender Meyer lemon & Sicilian olive oil sponge, whipped mascarpone, candied citrus zest, and toasted pine nuts.',
    price: 11.0,
    prepTime: '5–7 min',
    tags: ['vegetarian'],
    calories: 390,
    emoji: '🍋',
    gradient: 'linear-gradient(135deg, #fef9c3 0%, #eab308 100%)',
    image:
      'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80',
    modifierGroups: [],
  },
];
