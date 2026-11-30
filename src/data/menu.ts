// Menu content, transcribed verbatim from the client's PDFs:
//   KAJA_FINAL_MENU_FINAL.pdf             (food)
//   KAJA_BEVERAGE_MENU_FINAL_UPDATED.pdf  (drinks)
// The client asked that the site follows the PDFs exactly — keep their spelling,
// punctuation and price formats as printed, even where they look like typos.

export type MenuItem = {
  name: string;
  price?: string;
  description?: string;
  /** Allergen codes as printed, e.g. "F, So, G · RAW" */
  allergens?: string;
  /** Extra line under the description, e.g. an add-on */
  extra?: string;
};

export type MenuSection = {
  section: string;
  /** Bigger heading shown above this section when it starts a new group (e.g. "White Wine") */
  group?: string;
  /** Small line under the group heading */
  groupNote?: string;
  /** One price for the whole section (e.g. Classic Cocktails 185) */
  price?: string;
  /** Small line under the section heading (e.g. "GLS / BTL") */
  note?: string;
  /** Tighter rows for long name + price lists (spirits, wine) */
  compact?: boolean;
  items: MenuItem[];
};

export type CategoryData = {
  title: string;
  titleLines: string[];
  subtitle: string;
  /** Card image on /menu. Without one, a plain text card is shown. */
  card?: string;
  /** Name drawn over the card photo, for photos that don't have it baked in */
  cardTitle?: string;
  /** Stronger shadow behind cardTitle, for photos with a light top-left */
  lightCardTop?: boolean;
  /** Header image on the category page. Optional. */
  image?: string;
  imageHeight?: number;
  sectionTitle: string;
  leftText: string[];
  rightText: string[];
  sections: MenuSection[];
  /** Show the allergen key and tax note under the list */
  showFoodFooter?: boolean;
};

/** "Name | price" per line → compact items */
const list = (block: string): MenuItem[] =>
  block
    .trim()
    .split("\n")
    .map((line) => {
      const [name, price] = line.split(" | ").map((s) => s.trim());
      return price ? { name, price } : { name };
    });

export const ALLERGEN_KEY: { code: string; label: string }[] = [
  { code: "G", label: "Gluten" },
  { code: "D", label: "Dairy" },
  { code: "E", label: "Eggs" },
  { code: "F", label: "Fish" },
  { code: "S", label: "Shellfish" },
  { code: "Mo", label: "Molluscs" },
  { code: "N", label: "Tree Nuts" },
  { code: "So", label: "Soy" },
  { code: "Se", label: "Sesame" },
  { code: "Mu", label: "Mustard" },
  { code: "Su", label: "Sulphites" },
  { code: "C", label: "Celery" },
  { code: "P", label: "Peanuts" },
  { code: "GF", label: "Gluten-Free by recipe" },
  { code: "RAW", label: "Raw / lightly cured" },
];

export const ALLERGEN_DISCLAIMER =
  "Please inform our team of any allergies or intolerances before ordering. All dishes may contain traces of allergens due to shared kitchen preparation. GF indicates that the current recipe contains no gluten-containing ingredient; cross-contact may occur.";

export const PRICE_NOTE =
  "All prices are in IDR '000 and are subject to 11% government tax & 6% service charge.";

export const MENU_DATA: Record<string, CategoryData> = {
  appetizers: {
    title: "Appetizers Menu",
    titleLines: ["Appetizers", "Menu"],
    subtitle: "Start with the finest",
    card: "/png/menu/appetizers.png",
    image: "/png/menu/appetizer-menu.png",
    imageHeight: 756,
    sectionTitle: "Designed to Awaken the Palate",
    leftText: ["Fresh ingredients, vibrant", "flavours, and thoughtful", "composition come together to", "create the perfect beginning."],
    rightText: ["Designed to be shared,", "explored, and enjoyed, each", "dish invites guests deeper", "into the KAJA experience."],
    showFoodFooter: true,
    sections: [
      {
        section: "Cold & Raw",
        items: [
          { name: "Hamachi Crudo", allergens: "F, So, G · RAW", price: "180", description: "Charred pepper, mango & yuzu sauce · diced mango · pickled red onion · fresh chilli · coriander" },
          { name: "Salmon Crudo", allergens: "F, So, G, Se · RAW", price: "150", description: "Truffle ponzu · orange · pickled red onion · sesame" },
          { name: "Beef Carpaccio", allergens: "G, E, D, F, Mu · RAW", price: "195", description: "Caesar dressing · fried capers · baby rocket" },
          { name: "Burrata", allergens: "D, N · GF", price: "175", description: "Sundried tomato · tomato water · basil pesto & oil" },
          { name: "House Guacamole", allergens: "GF", price: "100", description: "Pomelo pearls · tomato jam · micro coriander · quinoa crackers" },
          { name: "Torched Tuna", allergens: "F, E, So, G, Se · RAW", price: "135", description: "Passionfruit sauce · nikkei aioli · pickled daikon & carrot" },
          { name: "Vitello Tonnato", allergens: "F, E, D, Mu, C, Su", price: "195", description: "Veal · tonnato sauce · fried capers · pickled red onion · chives" },
        ],
      },
      {
        section: "Hot Starters",
        items: [
          { name: "Sea Lollipop", allergens: "Mo, S, G, D, E, F, So, Se", price: "105", description: "Squid & prawn · okonomi sauce" },
          { name: "Wagyu Sando", allergens: "G, D, E, F, So, Su", price: "370", description: "Brioche · Kewpie mayonnaise · okonomi sauce · crispy panko" },
          { name: "Truffle Arancini", allergens: "G, D, E, C", price: "130", description: "Fresh mozzarella · aji amarillo mayo · micro basil" },
          { name: "Grilled Prawn", allergens: "S, D, G, So, F", price: "195", description: "Truffle cauliflower purée · tobiko · fried leeks" },
          { name: "Yuzu Scallop", allergens: "Mo, D, F, Su", price: "205", description: "Yuzu beurre blanc · salmon roe · fennel fronds" },
          { name: "Slow Braised Oxtail", allergens: "G, So, C", price: "210", description: "Crispy plantain · red chilli relish · fresh coriander" },
        ],
      },
    ],
  },

  mains: {
    title: "Mains Menu",
    titleLines: ["Mains", "Menu"],
    subtitle: "The heart of the meal",
    card: "/png/menu/mains.png",
    image: "/png/menu/mains-menu.png",
    imageHeight: 756,
    sectionTitle: "The Heart of the Experience",
    leftText: ["Crafted from exceptional", "ingredients and guided by", "contemporary technique, our", "signature dishes celebrate", "flavour at its fullest."],
    rightText: ["Each plate reflects KAJA's", "passion for creativity,", "precision, and memorable", "dining experiences."],
    showFoodFooter: true,
    sections: [
      {
        section: "Mains",
        items: [
          { name: "Black Cod", allergens: "F, D, So · GF", price: "230", description: "Parmesan mashed potato · sautéed beans · dill" },
          { name: "Pork Belly", allergens: "D, C · GF", price: "255", description: "Roasted apple & fennel · carrot and cumin purée" },
          { name: "Miso Chicken", allergens: "G, D, So, C", price: "210", description: "Miso mushroom sauce · grilled bok choi · chives" },
          { name: "Grilled Octopus", allergens: "Mo, D, E, G, So", price: "250", description: "Ocopa sauce · red cabbage mayo · tobiko · edamame" },
          { name: "Miso Cauliflower Steak", allergens: "So, N, C · GF", price: "180", description: "White miso butter bean purée · chimichurri · pomegranate · toasted almond flakes" },
        ],
      },
      {
        section: "Pasta",
        items: [
          { name: "Wagyu Ragù Pappardelle", allergens: "G, D", price: "210", description: "Slow-cooked wagyu ragù · pancetta · parmesan · basil" },
          { name: "Spaghetti Aglio, Olio e Peperoncino", allergens: "G, D, E, So", price: "180", description: "Roasted garlic cream · fresh chilli · parmesan · lemon herb breadcrumbs" },
          { name: "Roasted Pumpkin Bottoni", allergens: "G, D, Se", price: "185", description: "Roasted pumpkin filling · brown butter · tarragon · parmesan · lemon", extra: "Add ’Nduja +40" },
          { name: "KAJA Lasagna", allergens: "G, D, E, C", price: "200", description: "Crispy pasta layers · slow-cooked wagyu ragù · béchamel · tomato sauce · parmesan · basil oil" },
        ],
      },
      {
        section: "Robata / Grill",
        items: [
          { name: "Yellowfin Tuna Loin 200g", allergens: "F · GF", price: "230", description: "Cherry tomato · EVOO · sea salt" },
          { name: "Tenderloin 200g", allergens: "GF", price: "395", description: "Australian beef · sea salt · choice of sauce" },
          { name: "Picanha 200g", allergens: "D · GF", price: "425", description: "Charcoal robata · chimichurri · smoked paprika butter" },
          { name: "King Prawn Robata", allergens: "S, D, N · GF", price: "340", description: "Grilled jumbo prawns · coriander & jalapeño butter · almond flakes" },
          { name: "MB4 Wagyu Ribeye 300g", allergens: "GF", price: "645", description: "Australian Wagyu · sea salt · choice of sauce" },
          { name: "Tomahawk 800g", allergens: "GF", price: "1,300", description: "Australian beef · sea salt · to share" },
        ],
      },
      {
        section: "Sides",
        items: [
          { name: "Hand-Cut Fries", allergens: "D, E · GF", price: "95", description: "Triple-cooked · parmesan · truffle mayo · rosemary salt" },
          { name: "Mashed Potato", allergens: "D · GF", price: "65", description: "Ajada oil · chives" },
          { name: "Honey Carrots", allergens: "Se · GF", price: "65", description: "Honey & zaatar glaze" },
          { name: "Garden Salad", allergens: "D, Se · GF", price: "60", description: "Kale & cabbage · parmesan · honey & zaatar" },
        ],
      },
    ],
  },

  pizzas: {
    title: "Pizza Menu",
    titleLines: ["Pizza", "Menu"],
    subtitle: "Wood-fired perfection",
    // 'Nduja & Ricotta (card) and Mortadella & Pistachio (header) — both on the current menu
    card: "/png/menu/pizza-card.jpg",
    cardTitle: "Pizza",
    lightCardTop: true,
    image: "/png/menu/pizza-header.jpg",
    imageHeight: 756,
    sectionTitle: "Tradition Meets Creativity",
    leftText: ["Inspired by Italian tradition and", "elevated through premium", "ingredients, our pizzas balance", "simplicity with craftsmanship."],
    rightText: ["From carefully selected toppings to", "perfectly baked crusts, every detail", "is considered."],
    showFoodFooter: true,
    sections: [
      {
        section: "",
        items: [
          { name: "Margherita", allergens: "G, D", price: "130", description: "Tomato · fior di latte · grana padano · basil · EVOO" },
          { name: "Prosciutto e Funghi", allergens: "G, D", price: "150", description: "Tomato · fior di latte · mushrooms · cotto ham · basil · EVOO · grana padano" },
          { name: "Tonno e Cipolla", allergens: "G, D, F, Su · RAW", price: "165", description: "Four interpretations of onion · raw tuna · fior di latte · EVOO · grana padano" },
          { name: "Parmigiana", allergens: "G, D", price: "155", description: "Aubergine cream · fior di latte · roasted tomato · fried aubergine · basil · Parmigiano Reggiano · EVOO" },
          { name: "Quattro Formaggi", allergens: "G, D", price: "180", description: "Fior di latte · gorgonzola · grana padano · ricotta · lemon gel · EVOO · basil" },
          { name: "’Nduja & Ricotta", allergens: "G, D", price: "190", description: "Tomato · spicy ’nduja · ricotta · basil · EVOO · oregano" },
          { name: "Mortadella & Pistachio", allergens: "G, D, N", price: "220", description: "Fior di latte · grana padano · EVOO · mortadella · stracciatella · pistachio nuts · pesto" },
          { name: "Pizza al Padellino — Tuna Tonnato", allergens: "G, D, E, F, Mu, Su · RAW", price: "250", description: "High-hydration Nuvola dough · turmeric & chia seeds · crisp base · soft & airy crumb · tuna tartare · salsa tonnata · roasted cherry tomato · basil · lemon gel" },
        ],
      },
    ],
  },

  desserts: {
    title: "Dessert Menu",
    titleLines: ["Dessert", "Menu"],
    subtitle: "Sweet finales",
    card: "/png/menu/dessert.png",
    image: "/png/menu/dessert-menu.png",
    imageHeight: 770,
    sectionTitle: "A Sweet Ending to the Journey",
    leftText: ["Refined, indulgent, and", "beautifully balanced, our", "desserts are designed to leave a", "lasting impression."],
    rightText: ["A thoughtful finale that brings", "together creativity, texture, and", "flavour in every bite."],
    showFoodFooter: true,
    sections: [
      {
        section: "",
        items: [
          { name: "Warm Chocolate Soufflé", allergens: "G, D, E", price: "105", description: "Vanilla ice cream" },
          { name: "Tiramisù", allergens: "G, D, E", price: "105", description: "Mascarpone cream · coffee · cocoa" },
          { name: "Burnt Cheesecake", allergens: "D, E", price: "105", description: "Dark chocolate & coffee sauce" },
          { name: "Carrot Cake", allergens: "G, D, E, N", price: "95", description: "Spiced carrot · citrus cream cheese · candied ginger · salted caramel" },
          { name: "Mango Lollipop", allergens: "D, N", price: "85", description: "Mango ice cream · mango & ginger caramel · almond praline" },
          { name: "Pandan Cloud", allergens: "G, E", price: "105", description: "Pandan coconut ice cream · Italian meringue · passion fruit vinaigrette · savoiardi" },
        ],
      },
    ],
  },

  cocktails: {
    title: "Cocktail Menu",
    titleLines: ["Cocktail", "Menu"],
    subtitle: "Crafted to sip",
    card: "/png/menu/cocktails.png",
    image: "/png/menu/cocktail-menu.png",
    imageHeight: 756,
    sectionTitle: "Mixed with Creativity and Intention",
    leftText: ["Inspired by global influences", "and crafted with precision, each", "cocktail offers its own unique", "expression."],
    rightText: ["Designed to complement the", "atmosphere, cuisine, and energy of", "KAJA throughout the evening."],
    sections: [
      {
        section: "Signature Cocktails",
        items: [
          { name: "Azur", price: "165", description: "Gin Infused Blue Pea Flower, Blueberry Shrubs, Lemon Juice, Albumen, Angostura Orange" },
          { name: "The Jungle", price: "195", description: "White Rum, Spiced Rum, Campari, Orange Juice, Apple Juice, Pineapple Juice Hibiscus Syrup, Orgeat Syrup" },
          { name: "Passion Cloud 9", price: "200", description: "Vodka Infused Vanilla, Passion Fruit Puree, Triple Sec, Vanilla Syrup, Maringue" },
          { name: "Spicy Senorita", price: "180", description: "Tequila Infused Vanilla, Ginger Juice, Lime Juice, Chili Honey Syrup" },
          { name: "Sainful", price: "200", description: "Tequila Infused Vanilla, Passion Fruit Puree, Lemon Juice, Vanilla Syrup, Albumen" },
          { name: "Cave Garden", price: "180", description: "Rum Infused Blue Pea Flower, Berry Liqueur, Orgeat Syrup, Lemon Juice, Vegan Foamer, Angostura Bitter" },
          { name: "Sunset In Ubud", price: "155", description: "Gin Infused Blue Pea Flower, Lemon Juice, Rosemary & Clove Syrup, Tonic Water" },
          { name: "Blush Edition", price: "145", description: "Vodka Infused Vanilla, Cherry Liqueur, Strawberry Puree, Ginger Syrup, Lemon Juice, Albumen" },
          { name: "Reverie", price: "165", description: "Dry Gin, Cranberry Shrubs, Triple Sec, Lemon Juice, Albumen, Orange Bitter" },
          { name: "The Whisper", price: "185", description: "Bourbon Whisky, Orange Marmalade, Peach Liqueur, Lemon Juice, Albumen, Orange Bitter" },
          { name: "Sacred", price: "145", description: "Bourbon Whisky, Berry Liqueur, Dragon Fruit Cordial, Lemon Juice, Albumen" },
          { name: "The Sting", price: "110", description: "White Rum, Passion Fruit Puree, Chili Honey Syrup, Lemon Juice, Albumen" },
        ],
      },
      {
        section: "Classic Cocktails",
        price: "185",
        items: [
          { name: "Margarita", description: "Tequila, Triple Sec, Lime Juice, Sugar Syrup, Salt Rim" },
          { name: "Mojito", description: "White Rum, Lime Juice, Mint Leaf, Sugar Syrup, Soda Water" },
          { name: "Negroni", description: "Gin, Campari, Sweet Vermouth" },
          { name: "Espresso Martini", description: "Vodka, Coffee Liqueur, Espresso, Sugar Syrup" },
          { name: "Whisky Sour", description: "Bourbon Whisky, Lemon Juice, Sugar Syrup, Albumen, Angostura Bitter" },
          { name: "Daiquiri", description: "Rum, Triple Sec, Lime Juice, Sugar Syrup" },
          { name: "Lychee Martini", description: "Vodka, Lychee Liqueur, Lychee Juice, Lemon Juice, Sugar Syrup" },
          { name: "Dry Martini", description: "Vodka/Gin, Dry Vermouth, Olive Brine" },
          { name: "Old Fashioned", description: "Bourbon Whisky, Brown Sugar, Angostura Bitter, Orange Peel" },
          { name: "Pina Colada", description: "White Rum, Coconut Liqueur, Coconut Cream, Coconut Syrup, Pineapple Juice" },
          { name: "Cosmopolitan", description: "Vodka, Triple Sec, Cranberry Juice, Lemon Juice, Sugar Syrup" },
          { name: "Bloody Mary", description: "Vodka, Tomato Juice, Lemon Juice, Worcestershire Sauce, Tabasco, Salt, Pepper" },
          { name: "Amaretto Sour", description: "Amaretto Disaronno, Lemon Juice, Sugar Syrup, Albumen, Angostura Bitter" },
          { name: "Long Island Iced Tea", description: "Vodka, Gin, White Rum, Tequila, Triple Sec, Lemon Juice, Sugar Syrup, Coke" },
        ],
      },
      {
        section: "KAJA Spritz",
        items: [
          { name: "Aperol Spritz", price: "170", description: "Aperol, Sparkling Wine, Soda Water" },
          { name: "Campari Spritz", price: "185", description: "Campari, Sparkling Wine, Soda Water" },
          { name: "Island", price: "140", description: "White Rum, Coconut Liqueur, Coconut Syrup, Lemon Juice, Soda Water" },
        ],
      },
    ],
  },

  "shot-pods": {
    title: "Shot Pods",
    titleLines: ["Shot", "Pods"],
    subtitle: "A ritual worth sharing",
    card: "/png/menu/shot-pods.png",
    image: "/png/menu/shotpod-menu.png",
    imageHeight: 675,
    sectionTitle: "A Ritual Worth Sharing",
    leftText: ["Playful, unexpected, and made", "for sharing, Shot Pods bring a", "distinctive sense of occasion to", "every gathering."],
    rightText: ["More than a drink, they are a", "moment of connection designed to", "spark conversation and celebration."],
    sections: [
      {
        section: "Cocktails Pods",
        items: [
          { name: "Margarita", price: "80", description: "Tequila, Triple Sec, Lime Juice, Sugar Syrup, Sodium Alginate, Calsium Lactate" },
          { name: "Espresso Martini", price: "95", description: "Vodka, Coffee Liqueur, Espresso, Sugar Syrup, Sodium Alginate, Calsium Lactate" },
          { name: "Daiquiri", price: "80", description: "Rum, Triple Sec, Lime Juice, Sugar Syrup, Sodium Alginate, Calsium Lactate" },
          { name: "Mojito", price: "80", description: "White Rum, Lime Juice, Mint Leaf, Sugar Syrup, Soda Water, Sodium Alginate, Calsium Lactate" },
          { name: "Lychee Martini", price: "80", description: "Vodka, Lychee Liqueur, Lychee Juice, Lemon Juice, Sugar Syrup, Sodium Alginate, Calsium Lactate" },
          { name: "Cosmopolitan", price: "80", description: "Vodka, Triple Sec, Cranberry Juice, Lemon Juice, Sugar Syrup, Sodium Alginate, Calsium Lactate" },
        ],
      },
      {
        section: "Mocktails Pods",
        items: [
          { name: "Trilogy", price: "35", description: "Yuzu Jam, Calamansi Puree, Spiced Syrup, Lemon juice, Soda Water, Sodium Alginate, Calsium Lactate" },
          { name: "First Light", price: "35", description: "Hibiscus Syrup, Peach Cordial, Lemon Juice, Mint Leaf, Soda Water, Sodium Alginate, Calsium Lactate" },
        ],
      },
    ],
  },

  // ── New categories (no card/header images yet — waiting on the client) ──

  mocktails: {
    title: "Mocktails & Soft Drinks",
    titleLines: ["Mocktails &", "Soft Drinks"],
    subtitle: "Zero-proof, full flavour",
    card: "/png/menu/mocktails.jpg",
    cardTitle: "Mocktails & Soft Drinks",
    lightCardTop: true,
    image: "/png/menu/mocktails.jpg",
    imageHeight: 756,
    sectionTitle: "Crafted Without Compromise",
    leftText: ["Layered, vibrant, and made with", "the same care as our cocktails."],
    rightText: ["Alongside our coffee, teas, and", "soft drinks for every moment."],
    sections: [
      {
        section: "KAJA Mocktails",
        items: [
          { name: "Raspberry Mojito", price: "85", description: "Lemon juice, Lime & Mint Syrup, Simple Syrup, Soda Water, Raspberry Foam" },
          { name: "Fluer Blanche", price: "78", description: "Strawberry Puree, Lemon Juice, Rosemary & Clove Syrup, Coconut Foam" },
          { name: "First Light", price: "78", description: "Hibiscus Syrup, Peach Cordial, Lemon Juice, Mint Leaf, Soda Water" },
          { name: "Trilogy", price: "78", description: "Yuzu Jam, Calamansi Puree, Spiced Syrup, Lemon juice, Soda Water" },
          { name: "Terrain", price: "78", description: "Cucumber, Kiwi Mixtura, Rosemary & Clove Syrup, Lemon Juice, Albumen, Tonic Water" },
          { name: "Velvet", price: "85", description: "Apple Juice, Orgeat Syrup, Hibiscus Syrup, Lemon Juice, Clarified Beetroot" },
          { name: "Bloom", price: "85", description: "Orange Marmalade, Chamomile Mint & Butterfly Pea Tea, Elderflower Syrup, Lime Juice, Vegan Foamer" },
          { name: "Muse", price: "85", description: "Dragon Fruit Cordial, Orange Juice, Lemon Juice, Ginger Syrup, Cranberry Juice, Passion Fruit Foam" },
        ],
      },
      {
        section: "Soft Drinks",
        price: "35K",
        compact: true,
        items: list(`
Coke 330 ml
Coke Zero 330 ml
Sprite 330 ml
Ginger Ale 250 ml
Tonic Water 250 ml
Soda Water 250 ml
`),
      },
      {
        section: "Waters",
        compact: true,
        items: list(`
Equil Natural Water 760 ml | 80K
Equil Sparkling Water 760 ml | 85K
`),
      },
      {
        section: "Coffee & Tea",
        compact: true,
        items: [
          ...list(`
Bali Coffee | 45K
Espresso | 35K
Long Black / Americano | 35K
Cappucino Hot / Ice | 50K
Latte Hot / Ice | 50K
`),
          { name: "Option For Milk Substitution", price: "15K", description: "( Almond Milk )" },
          ...list(`
English Breakfast Tea | 35K
Royal Earl Grey Tea | 35K
Chamomile Mint Tea | 35K
Minty Breeze | 35K
Oriental Green Tea | 35K
Traditional Masala Chai | 35K
Black Tea | 30K
Black Iced Tea | 30K
Lychee Iced Tea | 30K
Lemon Iced Tea | 30K
Passion Fruit Iced Tea | 30K
`),
        ],
      },
    ],
  },

  spirits: {
    title: "Beer & Spirits",
    titleLines: ["Beer &", "Spirits"],
    subtitle: "By the glass or bottle",
    card: "/png/menu/spirits.jpg",
    cardTitle: "Beer & Spirits",
    image: "/png/menu/spirits.jpg",
    imageHeight: 756,
    sectionTitle: "A Considered Collection",
    leftText: ["From crisp local beers to", "rare tequilas and single malts."],
    rightText: ["Served by the glass or", "by the bottle."],
    sections: [
      {
        section: "Beers",
        compact: true,
        items: list(`
Bintang Pilsener 330 ml | 90K
Bali Hai Premium 330 ml | 90K
Prost Lager 330 ml | 90K
Corona 330ml | 115K
Sanmiguel Light 330 ml | 95K
Sanmiguel Pale 330 ml | 95K
`),
      },
      {
        section: "Vodka",
        note: "GLS / BTL",
        compact: true,
        items: list(`
Prime Vodka | 110 / 1.015
Tito's Vodka | 195 / 1.720
Absolut Vodka | 120 / 1.610
Reyka Vodka | 265 / 3.550
Ciroc Vodka | 220 / 3.120
Ketel One Vodka | 160 / 2.225
Grey Goose Vodka | 235 / 3.300
Belvedere Vodka | 280 / 3.765
`),
      },
      {
        section: "Tequila",
        note: "GLS / BTL",
        compact: true,
        items: list(`
Jose Cuervo Especial | 125 / 1.925
Eljimador Reposado | 180 / 2.765
Heradura Platta | 210 / 3.120
Jose Cuervo Tradisional | 175 / 2.530
1800 Anejo | 220 / 3.400
Espolon Anejo | 280 / 4.255
Don julio Reposado | 315 / 4.815
Don Julio Anejo 1942 | 925 / 13.120
Patron Reposado | 325 / 4.970
Clase Azul Reposado | 1.150 / 17.440
Clase Azul Platta | 1.040 / 15.835
Mezcal Machetazo | 240 / 3.710
Montelobos Mezcal | 450 / 6.390
`),
      },
      {
        section: "Brandy / Cognac",
        note: "GLS / BTL",
        compact: true,
        items: list(`
ST Remy Autentic | 120 / 1.770
Tesseron Composition | 320 / 4.585
Courvusier Cognac XO | 780 / 11.085
Courvusier Cognac V.S.O.P | 270 / 3.850
Remmy Martin V.S.O.P | 445 / 6.360
Hennessy V.S.O.P | 435 / 6.190
Martel V.S.O.P | 230 / 4.265
Martel Cordon Bleu XO | 925 / 13.100
`),
      },
      {
        section: "Rum",
        note: "GLS / BTL",
        compact: true,
        items: list(`
Bacardi Spiced | 110 / 1.080
Saccharum Spicy Rum | 110 / 1.090
Saccharum White Rum | 110 / 1.090
Bacardi Light | 110 / 1.080
Flor De Cana 12 Y | 250 / 3.365
Sailor Jerry | 150 / 1.905
Havana Club 7 | 185 / 2.415
Ron Zacapa | 290 / 4.190
Mount Gay Black Barrel | 195 / 2.575
`),
      },
      {
        section: "Gin",
        note: "GLS / BTL",
        compact: true,
        items: list(`
Beefeater Gin | 115 / 1.400
East Indies Pomelo Gin | 125 / 1.585
Bulldog Gin | 110 / 1.265
H Gin | 110 / 1.225
Bombay Saphire | 195 / 2.610
Roku Gin Select Edition | 210 / 2.620
Tanqueray Gin | 170 / 2.190
Tanqueray Ten | 275 / 3.915
Hendricks Gin | 265 / 3.550
Monkey 47 Dry Gin | 420 / 4.100
Four Pillars Bloody Shiraz Gin | 225 / 2.985
The Botanist Gin | 425 / 5.790
Sipsmith Gin | 230 / 3.370
`),
      },
      {
        group: "Whisky",
        groupNote: "GLS / BTL",
        section: "Blended Scotch Whisky",
        compact: true,
        items: list(`
Johny walker Black Label | 190 / 2.675
Johny Walker Double Black | 280/ 3.750
Johny walker Blue Label | 810/ 12.050
Dewar's 18 | 310 / 4.435
Chivas Regal 12 | 170 / 2.175
Chivas Regal 18 | 500 / 6.760
`),
      },
      {
        group: "Whisky",
        section: "American Whiskey",
        compact: true,
        items: list(`
Jim Beam White | 135 / 1.815
Jack Daniel No.7 | 185 / 2.405
Maker's Mark | 215 / 3.065
Wild Turkey | 240 / 3.425
Bulleit Rye | 205 / 2.705
Bulleit Bourbon | 205 / 2.705
Gentlemen Jack | 260 / 3.730
`),
      },
      {
        group: "Whisky",
        section: "Single Malt Scotch Whisky",
        compact: true,
        items: list(`
The Belvenie 12YO | 470 / 6.460
The Glenlivet 12 YO | 190 / 2.465
Dalwhinnie 15 YO | 325 / 4.370
Glenfiddich 12 YO | 300 / 4.065
The Singleton 12 YO | 280 / 3.745
Oban 14 YO | 430 / 5.890
Macallan Double Cask 12 YO | 595 / 8.190
`),
      },
      {
        group: "Whisky",
        section: "Islay Single Malt Whisky",
        compact: true,
        items: list(`
Laphroaig 10 YO | 405 / 5.940
Lagavullin 16 YO | 575 / 7.940
`),
      },
      {
        group: "Whisky",
        section: "Irish Whiskey",
        compact: true,
        items: list(`
Bushmill | 130 / 1.710
Jameson | 125 / 1.565
`),
      },
      {
        group: "Whisky",
        section: "Japanese Whisky",
        compact: true,
        items: list(`
Hibiki Japanese Whisky | 820/ 11.405
Matsui Pure Malt whisky 12 YO | 460/5.745
`),
      },
      {
        section: "Digestif / Apperitif",
        note: "GLS / BTL",
        compact: true,
        items: list(`
Martini Bianco | 110 / 1.665
Martini Extra Dry | 110 / 1.665
Martini Rosso | 110 / 1.665
DOM Benedictine | 245 / 3.230
Grand Marnier | 215 / 2.850
Aperol | 115 / 1.500
Campari | 170 / 2.335
Jagermaister | 145 / 1.815
Limoncello Accadenia | 145 / 1.960
Baileys | 125 / 1.690
Tia Maria | 160 / 2.075
Bols Triple Sec | 150 / 1.885
Bols Lychee Liqueur | 150 / 1.885
Amaretto Disaronno | 185 / 2.385
Balimoon Coconut Liqueur | 110 / 870
Fontaine Absinthe Blanche | 300 / 4.015
`),
      },
    ],
  },

  wine: {
    title: "Wine List",
    titleLines: ["Wine", "List"],
    subtitle: "From the cellar",
    card: "/png/menu/wine.jpg",
    cardTitle: "Wine",
    image: "/png/menu/wine.jpg",
    imageHeight: 756,
    sectionTitle: "Poured with Purpose",
    leftText: ["Champagne, sparkling, rosé,", "white, and red from around", "the world."],
    rightText: ["Selected to sit beside", "every dish on our menu."],
    sections: [
      {
        section: "Champagne",
        compact: true,
        items: list(`
N/V, Pinot Noir & Chardonnay, Gremillet Selection Brut, Champagne, France | 3.100
N/V, Pinot Noir, Pinot Meunier, & Chardonnay, Duval Leroy Reserve Brut, Champagne, France | 3.800
N/V, Pinot Noir Chardonnay Pinot Meunier, G.H.Humm Cordon Rouge Brut, Champagnge, France | 4.300
N/V, Pinot Meunier, Pinot Noir & Chardonnay, Nicolas Feuillatte Reserva Exclusive Brut, Champagne , France | 4.400
N/V, Chardonnay Pinot Noir & Pinot Meunier, Laurent Parrier Cuvee Brut, Champagne, France | 4.600
N/V, Pinot Noir, Chardonnay & Pinot Meunier , Louis Roederer Brut Premier Collection, Champagne France | 4.900
N/V, Pinot Noir, Pinot Meunier, & Chardonnay, Moet & Chandon Imperial, Champagne, France | 5.200
N/V, Pinot Noir, Chardonnay & Pinot Meunier, Veuve Clicquot Cuvee Brut, Champagne, France | 6.000
2015, Pinot Noir & Chardonnay, Louis Roederer Cristal Brut, Champagne, France | 16.400
2015, Chardonnay & Pinot Noir, Dom Perignon, Champagne, France | 18.725
`),
      },
      {
        section: "Sparkling Wine",
        compact: true,
        items: list(`
N/V Ugni Blanc, Colombard, Chenin Blanc, Folle Blanche & Menu Peneau, Louis PedrierBrut Excelent, Burgundy, France | 880
2025, Glera, Proseco, Extra Dry, Maschio Spumante Gran Cuvee Millesimato, Italy | 940
2023, Pinot Noir, Chardonnay, Alta Langa, DOCG, Italy | 2.230
N/V, Chardonnay, Norton Cosecha Especial Brut Premier Collection, Mendoza, Argentina | 1.130
N/V, Glera, Prosecco, Extra Dry, Mionetto, DOC, Italy | 1.280
N/V Chardonnay, Chateau Los Boldos Tradition Reserve Brut, Cachapoal Valley, Chile | 220 / 1.100
N/V Glera, Prosecco, Extra Dry, Fantinel, DOC, Friuli Grave, Italy | 1.250
N/V, Glera, Prosecco, Extra Dry, Ponte, DOC Traviso BIO, Veneto, Italy | 1.380
N/V, Chardonnay, Pinot Noir & Pinot Meunier, Chandon Brut, Australia | 1.950
N/V Glera, Prosecco, Extra Dry, Bottega Gold, DOC, Veneto, Italy | 2.050
`),
      },
      {
        section: "Rose Wine",
        compact: true,
        items: list(`
2023, Tempranillo, Rose, Montado, Spain | 135 / 760
2022, Malbec, Rose, Norton Rosado De Malbec, Mendoza, Argentina | 1.230
2024, Merlot, Rose, Roche Mazet, France | 1.080
2024, Cinsault & Grenache, Rose, Roche Mazet, France | 1.080
2025, Merlot, Cabarnet Suvignon & Cabarnet Franc, Rose, Mouton Cadet Bordeaux, France | 1.320
2024, Grenache, Cinsault & Syrah, Rose, The Pale, France | 1.570
2022, Grenache, Cinsault & Caladoc, Rose, Chateau d’Astros, France | 2.000
2022, Grenache, Syrah, Cinsault, Rolle, Cabernet Sauvignon & Semillon, Rose, Chateau Cavalier, France | 2.170
2025, Grenache, Cinsault & Rolle, rose, Whispering Angel, France | 2.500
`),
      },
      {
        group: "White Wine",
        section: "Chardonnay",
        compact: true,
        items: list(`
2024, Verdejo & Chardonnay, Montado, La Mancha , Spain | 135 / 760
2017, Chardonnay, Reserva, Ta Bali Vetas Blancas, Chile | 1.150
2023, Chardonnay, Founders' Estate, Beringer, California, USA | 1.420
2023, Chardonnay WYNNS Coonawarra Estate, Australia | 1.550
2019, Chardonnay, Hahn SLH, California, USA | 2.040
2023, Chardonnay, Macon Villages, Burgundy, France | 1.750
`),
      },
      {
        group: "White Wine",
        section: "Sauvignon Blanc",
        compact: true,
        items: list(`
2025, Sauvignon Blanc, Shearwater, Marlborough, New Zealand | 185/ 1.030
2023, Sauvignon Blanc, Domaine Tariquet, Gascogne, France | 1.120
2022, Sauvignon Blanc, Canyon Road, California, USA | 1.110
2024, Sauvignon Blanc, Obikwa, Stellenbosch Western Cape, South Africa | 1.140
2025, Sauvignon Blanc, HaHa, Marlborough, New Zealand | 1.310
2025, Sauvignon Blanc, Astrolabe, Marlborough, New Zealand | 1.490
`),
      },
      {
        group: "White Wine",
        section: "Pinot Grigio / Pinot Gris",
        compact: true,
        items: list(`
2025, Pinot Grigio, Ponte, DOC Delle Venezie, Italy | 980
2024, Pinot Grigio, Corte Giara, DOC Delle Venezie, Italy | 1.060
2024, Pinot Gris, Shearwater, New Zealand | 1.030
2025, Pinot Gris, Black Cottage, New Zealand | 205 / 1.130
2023, Pinot Grigio, Fantinel, Borgo Tesis, Friuli Grave DOC, Italy | 1.210
2023, Pinot Grigio, Santa Margherita, Italy | 1.700
`),
      },
      {
        group: "White Wine",
        section: "Riesling",
        compact: true,
        items: list(`
2024, Riesling, Two Rivers Juliet, Marlborough, New Zealand | 220 / 1.240
2022, Reisling , Schloss Vollrads, Rheingau, Germany | 1.410
2023, Riesling, Schieferkopf, Baden Valley, Germany | 1.470
2022, Reisling, Dagobert Specialities Vieilles Vignes, France | 1.650
2024, Riesling, Penfolds Bin 51 Eden Valley, Australia | 2.120
`),
      },
      {
        group: "Red Wine",
        section: "Malbec",
        compact: true,
        items: list(`
2025, Malbec, Norton Barrel Select, Mendoza, Argentina | 215 / 1.210
2021, Malbec & Cabernet Sauvignon, Bodegas Caro Amancaya, Mendoza, Argentina | 1.680
2022, Malbec, Trapice Medalla, Mendoza, Argentina | 1.880
2020, Malbec, Mi Terruno Mayacaba, Mendoza, Argentina | 2.780
2018, Malbec, Cabernet Franc, Cabernet Sauvignon, Norton Gernot Langes, Mendoza, Argentina | 4.900
2025, Malbec, 19 Crime, Barrosa Valley, Australia | 1.120
`),
      },
      {
        group: "Red Wine",
        section: "Pinot Noir",
        compact: true,
        items: list(`
2024, Pinot Noir, Roche Mazet, IGP Pays d’Oc, Franc | 180 / 1.020
2023, Pinot Noir, Shearwater, Marlborough, New Zealand | 1.240
2022, Pinot Noir, Bogle, California, USA | 1.420
2024, Pinot Noir, Haha Marlborough, New Zealand | 1.560
2023, Pinot Noir, Babich, Marlborough, New Zealand | 1.810
2017, Pinot Noir, Matua Land & Legend, Central Otago, New Zealand | 2.820
`),
      },
      {
        group: "Red Wine",
        section: "Shiraz / Syrah",
        compact: true,
        items: list(`
2021, Syrah, Cousino Macul, Central Valley, Chile | 880
2025, Shiraz, JJ MC William, Australia | 170 / 960
2024, Shiraz, Grant Burge 56, Australia | 1.080
2021, Syrah, Casa Sillva De La Costa, Chile | 1.500
2023, Shiraz, Penfolds Bin 28, Australia | 2.340
2023, Syrah, Grenache, Cinsault, Cabernet Sauvignon & Viognier, The Chocolate Block, South Africa | 2.340
`),
      },
      {
        group: "Red Wine",
        section: "Cabernet Sauvignon",
        compact: true,
        items: list(`
2021, Cabernet Sauvignon, Round Hill, California, USA | 215 / 1.210
2018, Cabernet Sauvignon, McW Reserve 660 Hilltops, Australia | 1.440
2020, Cabernet Sauvignon, Chateu Souverain, California, USA | 1.600
2021, Cabernet Sauvignon, Errazuriz Max, Aconcagua Valley, Chile | 1.760
2019, Carbarnet Sauvignon, 20 Barrel, Cono Sur, Limited Edition, Maipo Valley, Chile | 2.350
2022, Cabarnet Sauvignon, Penfold Bin 407, Australia | 5.330
`),
      },
      {
        group: "Red Wine",
        section: "Merlot",
        compact: true,
        items: list(`
2019, Merlot, Cono Sur Reserva, Colchaagua Valley, Chile | 980
2025, Merlot, Roche Mazet, Languedoc, Franc | 1.080
2022, Merlot, Casillero del Diablo Reserva White Label, Rapel Valley, Chile | 205 / 1.130
2024, Merlot, Cabernet Franc, Black Cottage, New Zealand | 1.130
2018, Merlot, Tempus Two Varietal Series, Australia | 1.320
2020, Merlot , Dark Horse, California, USA | 1.240
`),
      },
      {
        group: "Red Wine",
        section: "Other Varietas",
        compact: true,
        items: list(`
2022, Negroamaro, Meseira Borgo De Trulli, Puglia, Italy | 1.100
2023, Pinotage, Obikwa, Stellenbosch, Western Cape, South Africa | 1.140
2020, Merlot, Sangiovese, Gran Passaia Rosso Toscana IGT , Tuscany, Italy | 1.280
2022, Tempranillo, El Coto Crianza, Rioja, Spain | 1.310
2020, Carmenere, Reserva, Escudo Rojo, B.P. De Rothschild, Chile | 1.550
2020, Tempranillo, Macan Clasico, DOCa Rioja, Spain | 5.100
`),
      },
      {
        section: "Sweet & Port Wine",
        compact: true,
        items: list(`
2021, Moscato D’Asti, Ca’de LionPer Elisa,DOCG, Italy | 1.240
2024, Viognier, Chenin Blanc & Chardonnay,Intis Finca Las Moras Sweet Wine, San Juan, Argentina | 740
N/V, Tourig Nacional, Touriga Franca, Tempranillo, Tinta Barroca & Tinta Cao, Smith Woodhouse Ruby Port, Douro Valley, Portugal | 1.670
N/V, Tourig Nacional, Touriga Franca, Tempranillo, Tinta Barroca & Tinta Cao, Reserve, Smith Woodhouse Lodge Port, Portugal | 2.000
`),
      },
    ],
  },
};
