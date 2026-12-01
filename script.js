const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
];
console.log(products);

// 1. Hent ut produkter som koster 200 og under
const priceCheck = products.filter((item) => {
  // <= sjekkar begge om den er 200 kr eller under, og returnerer akkurat dei verdiene
  return item.price <= 200;
});
console.log(priceCheck);

// 2. Hent ut alle produkt namnene
const productNames = products.map((item) => {
  // Lister ut alle produktnamnene i eit array
  return item.name;
});
console.log(productNames);

// 3. Hente ut all produkter inni kategorien "electronics"
const electronicsFilter = products.filter((item) => {
  // Filtrer alle produktene vekk untatt dei som er i namnet kategorien
  return item.category === "electronics";
});
console.log(electronicsFilter);

// 4. Bruk en array metode for å finne ut hvis eit produkt kostar over 1000 kr (boolean)
const thousandPriceTrue = products.some((item) => {
  // .some er ei metode som filtrer med ein boolean
  return item.price >= 1000;
});
console.log(thousandPriceTrue);

// 5. Summere totalkostnad for alle produktene
const shoppingCart = products.reduce((total, item) => {
  // total starter med 0 og blir plusset med det some blir henta ved pris verdiene frå arrayet
  return total + item.price;
}, 0);
console.log(shoppingCart);
