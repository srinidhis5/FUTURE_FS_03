const paletteFor = (name) => {
  const lower = name.toLowerCase();
  if (lower.includes("red velvet")) return ["#9b1c31", "#f7dce4", "#fff5f0"];
  if (lower.includes("blueberry") || lower.includes("black currant")) return ["#3f2a74", "#d9d0ff", "#fff5f0"];
  if (lower.includes("mango") || lower.includes("pine apple")) return ["#f2a51a", "#ffe2a8", "#fff7e1"];
  if (lower.includes("green apple")) return ["#74a65b", "#d9f1c5", "#fff7e1"];
  if (lower.includes("strawberry") || lower.includes("rasperry")) return ["#d94a6a", "#ffd7df", "#fff5f0"];
  if (lower.includes("choco") || lower.includes("chocolate") || lower.includes("brownie") || lower.includes("coffee")) return ["#5b2e22", "#d7a06f", "#fff1df"];
  if (lower.includes("butterscotch") || lower.includes("caramel")) return ["#c77b23", "#ffe0a8", "#fff5e5"];
  return ["#b76e79", "#ffe4e1", "#fffaf0"];
};

const svgImage = (name, category) => {
  const [primary, secondary, base] = paletteFor(name);
  const lower = `${name} ${category}`.toLowerCase();
  let art = "";

  if (lower.includes("drink") || lower.includes("shake") || lower.includes("mocktail") || lower.includes("coffee")) {
    art = `<path d="M146 86h108l-14 142h-80z" fill="${base}" stroke="${primary}" stroke-width="8"/><path d="M158 122h84l-8 82h-68z" fill="${secondary}"/><path d="M172 62h62" stroke="${primary}" stroke-width="9" stroke-linecap="round"/><circle cx="198" cy="161" r="24" fill="${primary}" opacity=".22"/>`;
  } else if (lower.includes("sandwich") || lower.includes("burger") || lower.includes("roll") || lower.includes("fries") || lower.includes("nuggets")) {
    art = `<path d="M78 188h244l-122-82z" fill="${secondary}" stroke="${primary}" stroke-width="8" stroke-linejoin="round"/><path d="M84 214h232" stroke="${primary}" stroke-width="16" stroke-linecap="round"/><circle cx="143" cy="171" r="11" fill="${primary}" opacity=".35"/><circle cx="222" cy="157" r="10" fill="${primary}" opacity=".28"/>`;
  } else if (lower.includes("waffle")) {
    art = `<rect x="95" y="78" width="210" height="160" rx="24" fill="${secondary}" stroke="${primary}" stroke-width="8"/><path d="M128 86v144M166 86v144M204 86v144M242 86v144M282 86v144M104 112h196M104 150h196M104 188h196" stroke="${primary}" stroke-width="6" opacity=".55"/><circle cx="252" cy="102" r="16" fill="${primary}" opacity=".35"/>`;
  } else if (lower.includes("cup") || lower.includes("muffin")) {
    art = `<path d="M130 128h140l-18 112H148z" fill="${secondary}" stroke="${primary}" stroke-width="8"/><path d="M122 132c8-48 148-48 156 0z" fill="${base}" stroke="${primary}" stroke-width="8"/><circle cx="175" cy="91" r="13" fill="${primary}" opacity=".4"/><circle cx="219" cy="86" r="12" fill="${primary}" opacity=".3"/>`;
  } else if (lower.includes("cheese") || lower.includes("tiramisu") || lower.includes("panna")) {
    art = `<path d="M98 204l196-92v118H98z" fill="${base}" stroke="${primary}" stroke-width="8" stroke-linejoin="round"/><path d="M128 188l132-58" stroke="${secondary}" stroke-width="18" stroke-linecap="round"/><circle cx="216" cy="169" r="12" fill="${primary}" opacity=".35"/>`;
  } else if (lower.includes("brownie")) {
    art = `<rect x="92" y="96" width="216" height="136" rx="18" fill="${primary}"/><path d="M102 132h196M122 98l48 134M208 98l48 134" stroke="${secondary}" stroke-width="8" opacity=".7"/><circle cx="151" cy="158" r="10" fill="${base}" opacity=".55"/>`;
  } else if (lower.includes("ice cream")) {
    art = `<path d="M154 142h92l-46 110z" fill="${secondary}" stroke="${primary}" stroke-width="8"/><circle cx="178" cy="120" r="36" fill="${base}" stroke="${primary}" stroke-width="8"/><circle cx="222" cy="116" r="36" fill="${primary}" opacity=".55"/>`;
  } else {
    art = `<ellipse cx="200" cy="232" rx="112" ry="18" fill="${primary}" opacity=".18"/><rect x="88" y="116" width="224" height="104" rx="26" fill="${primary}"/><path d="M88 148c30 18 54-16 84 0s54 18 86 0 42-8 54 0v-34H88z" fill="${secondary}"/><path d="M112 112c16-38 162-38 176 0z" fill="${base}" stroke="${primary}" stroke-width="8"/><circle cx="148" cy="96" r="12" fill="${primary}" opacity=".45"/><circle cx="205" cy="88" r="11" fill="${primary}" opacity=".35"/><circle cx="252" cy="98" r="12" fill="${primary}" opacity=".45"/>`;
  }

  const safeName = name.replaceAll("&", "and");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${base}"/><stop offset="1" stop-color="${secondary}"/></linearGradient></defs><rect width="400" height="300" fill="url(#bg)"/><circle cx="54" cy="52" r="40" fill="${primary}" opacity=".12"/><circle cx="338" cy="238" r="58" fill="${primary}" opacity=".1"/>${art}<text x="200" y="276" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="${primary}">${safeName}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const imagePath = (fileName) => `/images/${fileName}`;

const menuImages = {
  "Vanilla Fresh Cream Cake": imagePath("Vanilla_Fresh_Cream_Cake.png"),
  "Black Forest Fresh Cream Cake": imagePath("Black_Forest_Fresh_Cream_Cake.png"),
  "White Forest Fresh Cream Cake": imagePath("White_Forest_Fresh_Cream_Cake.png"),
  "Black Currant Fresh Cream Cake": imagePath("Black_Currant_Fresh_Cream_Cake.png"),
  "Butterscotch Fresh Cream Cake": imagePath("Butterscotch_Fresh_Cream_Cake.png"),
  "Mango Fresh Cream Cake": imagePath("Mango_Fresh_Cream_Cake.png"),
  "Pine Apple Fresh Cream Cake": imagePath("Pineapple_Fresh_Cream_Cake.png"),
  "Green Apple Fresh Cream Cake": imagePath("Green_Apple_Fresh_Cream_Cake.png"),
  "Strawberry Fresh Cream Cake": imagePath("Strawberry_Fresh_Cream_Cake.png"),
  "Blueberry Fresh Cream Cake": imagePath("Blueberry_Fresh_Cream_Cake.png"),
  "Irish Coffee Fresh Cream Cake": imagePath("Irish_Coffee_Fresh_Cream_Cake.png"),
  "Red Velvet Fresh Cream Cake": imagePath("Red_Velvet_Fresh_Cream_Cake.png"),
  "Swiss Chocolate": imagePath("Swiss_Chocolate.png"),
  "Choco Vanilla": imagePath("Choco_Vanilla.png"),
  "Choco Strawberry": imagePath("Choco_Strawberry.png"),
  "Choco Caramel": imagePath("Choco_Caramel.png"),
  "Choco Mocha": imagePath("Choco_Mocha.png"),
  "Choco Almond": imagePath("Choco_Almond.png"),
  "Choco Truffle": imagePath("Choco_Truffle.png"),
  "Dead by Chocolate": imagePath("Dead_by_Chocolate.png"),
  "Choco Fudge": imagePath("Choco_Fudge.png"),
  "Choco Exotic": imagePath("Choco_Exotic.png"),
  "Choco Fantacy": imagePath("Choco_Fantacy.png"),
  "Red Velvet Cheese Cake": imagePath("Red_Velvet.png"),
  "Rainbow Cheese Cake": imagePath("Rainbow.png"),
  "Blueberry Cheese Cake": imagePath("Blueberry.png"),
  "Rasperry Cheese Cake": imagePath("Raspberry.png"),
  "Green Apple Cheese Cake": imagePath("Green_Apple.png"),
  "Fruit Fantasy Cheese Cake": imagePath("Fruit_Fantasy.png"),
  "Chocolate Cheese Cake": imagePath("Chocolate.png"),
  "Expresso Cheese Cake": imagePath("Expresso.png"),
  "Kit Kat Cheese Cake": imagePath("Kit_Kat.png"),
  "Chocolate Oreo Cheese Cake": imagePath("Chocolate_Oreo.png"),
  "Chocolate Coffee Tiramisu": imagePath("Tiramisu.png"),
  "Panna Cotta Cheese Cake": imagePath("Panna_Cotta.png"),
  "Triple Chocolate Cheese Cake": imagePath("Triple_Chocolate.png"),
  "Hazelnut Cheese Cake": imagePath("Hazelnut.png"),
  "Nutella Brownie Cheese Cake": imagePath("Nutella_Brownie.png"),
  "Ferrero Rocher Cheese Cake": imagePath("Ferrero_Rocher.png"),
  "White Choco Chip Brownie": imagePath("White_Choco_Chip_Brownie.png"),
  "Dark Choco Chip Brownie": imagePath("Dark_Choco_Chip_Brownie.png"),
  "Walnut Brownie": imagePath("Walnut_Brownie.png"),
  "Nutella Brownie": imagePath("Nutella_Brownie.png"),
  "Almond Brownie": imagePath("Almond_Brownie.png"),
  "Brownie Truffle": imagePath("Brownie_Truffle.png"),
  "Choco Almond Jar Cake": imagePath("Choco_Almond_Jar_Cake.png"),
  "Choco Truffle Jar Cake": imagePath("Choco_Truffle_Jar_Cake.png"),
  "Butterscotch Jar Cake": imagePath("Butterscotch_Jar_Cake.png"),
  "Red Velvet Jar Cake": imagePath("Red_Velvet_Jar_Cake.png"),
  "Choco Strawberry Jar Cake": imagePath("Choco_Strawberry_Jar_Cake.png"),
  "Vanilla Thick Shake": imagePath("Vanilla_Thick_Shake.png"),
  "Strawberry Thick Shake": imagePath("Strawberry_Thick_Shake.png"),
  "Mango Thick Shake": imagePath("Mango_Thick_Shake.png"),
  "Black Currant Thick Shake": imagePath("Black_Currant_Thick_Shake.png"),
  "Blueberry Thick Shake": imagePath("Blueberry_Thick_Shake.png"),
  "Double Chocolate Thick Shake": imagePath("Double_Chocolate_Thick_Shake.png"),
  "Chocolate Oreo Thick Shake": imagePath("Chocolate_Oreo_Thick_Shake.png"),
  "Cold Coffee": imagePath("Cold_Coffee.png"),
  "Mint Lime Mocktail": imagePath("Mint_Lime_Mocktail.png"),
  "Blueberry Mocktail": imagePath("Blueberry_Mocktail.png"),
  "Strawberry Mocktail": imagePath("Strawberry_Mocktail.png"),
  "Green Apple Mocktail": imagePath("Green_Apple_Mocktail.png"),
  "Classic Veg Mayo Sandwich": imagePath("Classic_Veg_Mayo_Sandwich.png"),
  "Veg Cheese Sandwich": imagePath("Veg_Cheese_Sandwich.png"),
  "Sweet Corn Sandwich": imagePath("Sweet_Corn_Sandwich.png"),
  "Corn And Capsicum Sandwich": imagePath("Corn_And_Capsicum_Sandwich.png"),
  "Paneer Cottage Sandwich": imagePath("Paneer_Cottage_Sandwich.png"),
  "Classic King": imagePath("Classic_King.png"),
  "The Red Wonder": imagePath("The_Red_Wonder.png"),
  "Peanut Butter Chocolate": imagePath("Peanut_Butter_Chocolate.png"),
  "Brownie Heaven": imagePath("Brownie_Heaven.png"),
  "Chocolate Overloaded": imagePath("Chocolate_Overloaded.png"),
  "Death By Chocolate": imagePath("Death_By_Chocolate.png"),
  "Naughty Nutella": imagePath("Naughty_Nutella.png"),
  "Triple Chocolate": imagePath("Triple_Chocolate.png"),
  "Lava Cake": imagePath("Lava_Cake.png"),
  "Dream Cake": imagePath("Dream_Cake.png"),
  "Burger": imagePath("Burger.png"),
  "French Fries": imagePath("French_Fries.png"),
  "Nuggets": imagePath("Nuggets.png"),
  "Muffins": imagePath("Muffins.png"),
  "Cup Cakes": imagePath("Cup_Cakes.png"),
  "Chocolates": imagePath("Chocolates.png"),
  "Ice Cream": imagePath("Ice_Cream.png"),
  "Snow Spray": imagePath("Snow_Spray.png"),
  "Party Poppers": imagePath("Party_Poppers.png"),
  "Sprinkler Candle": imagePath("Sprinkler_Candle.png")
};

const menuImage = (name, fallback) => menuImages[name] || fallback;

// ─── WORKING IMAGE URLS (Unsplash direct links, no source.unsplash) ───────────

const IMG = menuImages;
const cakeOffer = "OFFER: BUY 1 KG, GET 1/2 KG FREE!";

const freshCream = [
  ["Vanilla", 350, 690],
  ["Black Forest", 350, 690],
  ["White Forest", 350, 690],
  ["Black Currant", 350, 690],
  ["Butterscotch", 375, 740],
  ["Mango", 350, 690],
  ["Pine Apple", 350, 690],
  ["Green Apple", 350, 690],
  ["Strawberry", 350, 690],
  ["Blueberry", 400, 790],
  ["Irish Coffee", 350, 690],
  ["Red Velvet", 500, 990]
].map(([name, halfKg, oneKg]) => {
  const itemName = `${name} Fresh Cream Cake`;
  return {
    id: `fresh-${name.toLowerCase().replaceAll(" ", "-")}`,
    name: itemName,
    category: "Fresh Cream Cakes",
    description: `1/2 kg Rs. ${halfKg} | 1 kg Rs. ${oneKg}`,
    price: `1/2 kg Rs. ${halfKg} | 1 kg Rs. ${oneKg} | ${cakeOffer}`,
    image: IMG[itemName] || svgImage(itemName, "cake")
  };
});

const chocolateFlavours = [
  ["Swiss Chocolate", 450, 850],
  ["Choco Vanilla", 400, 790],
  ["Choco Strawberry", 400, 790],
  ["Choco Caramel", 400, 790],
  ["Choco Mocha", 400, 790],
  ["Choco Almond", 450, 850]
].map(([name, halfKg, oneKg]) => ({
  id: `chocolate-${name.toLowerCase().replaceAll(" ", "-")}`,
  name,
  category: "Chocolate Flavours",
  description: "Chocolate flavour cake available in 1/2 kg and 1 kg sizes.",
  price: `1/2 kg Rs. ${halfKg} | 1 kg Rs. ${oneKg} | ${cakeOffer}`,
  image: IMG[name] || svgImage(name, "cake")
}));

const signatureFlavours = [
  ["Choco Truffle", 500, 950],
  ["Dead by Chocolate", 550, 990],
  ["Choco Fudge", 450, 850],
  ["Choco Exotic", 450, 850],
  ["Choco Fantacy", 450, 850]
].map(([name, halfKg, oneKg]) => ({
  id: `signature-${name.toLowerCase().replaceAll(" ", "-")}`,
  name,
  category: "Signature Flavour",
  description: "Signature chocolate cake from the DKS DOLCI menu.",
  price: `1/2 kg Rs. ${halfKg} | 1 kg Rs. ${oneKg} | ${cakeOffer}`,
  image: IMG[name] || svgImage(name, "cake")
}));

const cheeseCakes = [
  ["Red Velvet Cheese Cake", 1200],
  ["Rainbow Cheese Cake", 1200],
  ["Blueberry Cheese Cake", 1300],
  ["Rasperry Cheese Cake", 1300],
  ["Green Apple Cheese Cake", 1300],
  ["Fruit Fantasy Cheese Cake", 1300],
  ["Chocolate Cheese Cake", 1400],
  ["Expresso Cheese Cake", 1400],
  ["Kit Kat Cheese Cake", 1400],
  ["Chocolate Oreo Cheese Cake", 1400],
  ["Chocolate Coffee Tiramisu", 1400],
  ["Panna Cotta Cheese Cake", 1400],
  ["Triple Chocolate Cheese Cake", 1600],
  ["Hazelnut Cheese Cake", 1600],
  ["Nutella Brownie Cheese Cake", 1900],
  ["Ferrero Rocher Cheese Cake", 2200]
].map(([name, oneKg]) => ({
  id: `cheesecake-${name.toLowerCase().replaceAll(" ", "-")}`,
  name,
  category: "Cheese Cake",
  description: "Premium cheese cake available in 1 kg size.",
  price: `1 kg Rs. ${oneKg}`,
  image: IMG[name] || svgImage(name, "cheesecake")
}));

const brownies = [
  ["White Choco Chip Brownie", 80],
  ["Dark Choco Chip Brownie", 80],
  ["Walnut Brownie", 80],
  ["Nutella Brownie", 95],
  ["Almond Brownie", 80],
  ["Brownie Truffle", 80]
].map(([name, price]) => ({
  id: `brownie-${name.toLowerCase().replaceAll(" ", "-")}`,
  name,
  category: "Brownie",
  description: "Single piece brownie from the DKS DOLCI dessert counter.",
  price: `1 pc Rs. ${price}`,
  image: IMG[name] || svgImage(name, "brownie")
}));

const jarCakes = [
  ["Choco Almond Jar Cake", 110],
  ["Choco Truffle Jar Cake", 110],
  ["Butterscotch Jar Cake", 90],
  ["Red Velvet Jar Cake", 110],
  ["Choco Strawberry Jar Cake", 90]
].map(([name, price]) => ({
  id: `jar-${name.toLowerCase().replaceAll(" ", "-")}`,
  name,
  category: "Jar Cake",
  description: "Single jar cake, rich and easy to carry for quick dessert cravings.",
  price: `1 pc Rs. ${price}`,
  image: IMG[name] || svgImage(name, "jar cake")
}));

const drinks = [
  ["Vanilla Thick Shake", 90],
  ["Strawberry Thick Shake", 90],
  ["Mango Thick Shake", 90],
  ["Black Currant Thick Shake", 90],
  ["Blueberry Thick Shake", 90],
  ["Double Chocolate Thick Shake", 95],
  ["Chocolate Oreo Thick Shake", 95],
  ["Cold Coffee", 120],
  ["Mint Lime Mocktail", 70],
  ["Blueberry Mocktail", 70],
  ["Strawberry Mocktail", 70],
  ["Green Apple Mocktail", 70]
].map(([name, price]) => ({
  id: `drink-${name.toLowerCase().replaceAll(" ", "-")}`,
  name,
  category: "Drinks",
  description: name.includes("Mocktail") ? "Refreshing mocktail from the drinks menu." : "Thick shake from the DKS DOLCI drinks menu.",
  price: `Rs. ${price}`,
  image: IMG[name] || svgImage(name, "drink")
}));

const sandwiches = [
  ["Classic Veg Mayo Sandwich", 80],
  ["Veg Cheese Sandwich", 80],
  ["Sweet Corn Sandwich", 80],
  ["Corn And Capsicum Sandwich", 80],
  ["Paneer Cottage Sandwich", 80]
].map(([name, price]) => ({
  id: `sandwich-${name.toLowerCase().replaceAll(" ", "-")}`,
  name,
  category: "Sandwich",
  description: "Fresh sandwich from the savoury menu.",
  price: `Rs. ${price}`,
  image: IMG[name] || svgImage(name, "sandwich")
}));

const waffles = [
  ["Classic King", 99],
  ["The Red Wonder", 99],
  ["Peanut Butter Chocolate", 99],
  ["Brownie Heaven", 99],
  ["Chocolate Overloaded", 109],
  ["Death By Chocolate", 109],
  ["Naughty Nutella", 109],
  ["Triple Chocolate", 109]
].map(([name, price]) => ({
  id: `waffle-${name.toLowerCase().replaceAll(" ", "-")}`,
  name,
  category: "Waffle",
  description: "Fresh waffle from the DKS DOLCI dessert menu.",
  price: `Rs. ${price}`,
  image: IMG[name] || svgImage(name, "waffle")
}));

const addOns = [
  ["Lava Cake", "Rs. 50"],
  ["Dream Cake", "Rs. 110"],
  ["Burger", "Starts from Rs. 120"],
  ["French Fries", "Rs. 60, 70"],
  ["Nuggets", "Rs. 80"],
  ["Muffins", "Rs. 40"],
  ["Cup Cakes", "Rs. 40"],
  ["Chocolates", "Rs. 15"],
  ["Ice Cream", "Rs. 50"],
  ["Snow Spray", "Rs. 30"],
  ["Party Poppers", "Rs. 40"],
  ["Sprinkler Candle", "Rs. 30"]
].map(([name, price]) => ({
  id: `addon-${name.toLowerCase().replaceAll(" ", "-")}`,
  name,
  category: "Add-ons",
  description: "Available at the shop for birthdays, snacks, and other celebrations.",
  price,
  image: IMG[name] || svgImage(name, name.includes("Cake") || name.includes("Cup") ? "cake" : "bakery")
}));

export const cakeItems = [
  ...freshCream,
  ...chocolateFlavours,
  ...signatureFlavours,
  ...cheeseCakes,
  ...brownies,
  ...jarCakes,
  ...drinks,
  ...sandwiches,
  ...waffles,
  ...addOns
];

export const categories = [
  "All",
  "Fresh Cream Cakes",
  "Chocolate Flavours",
  "Signature Flavour",
  "Cheese Cake",
  "Brownie",
  "Jar Cake",
  "Drinks",
  "Sandwich",
  "Waffle",
  "Add-ons"
];

export const galleryImages = [];
