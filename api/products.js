// API exercise: integrate a real API
// Open this URL in your browser first and read the JSON:
export const API_URL = process.env.API_URL ?? "https://dummyjson.com/products?limit=10";

// 1. Fetch the data
export async function getProducts(url = API_URL) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { products } = await response.json();
  return products;
}

// 2. List all product titles and prices
export const listTitlesAndPrices = (products) => {
  return products.map(({ title, price }) => `${title}: ${price.toFixed(2)}`);
};

// 3. Average rating per category: reduce + grouping
export function averageRatingByCategory(products) {
  const groups = products.reduce((groups, { category, rating }) => {
    const group = (groups[category] ??= { sum: 0, count: 0 });
    group.sum += rating;
    group.count += 1;
    return groups;
  }, Object.create(null));

  return Object.fromEntries(Object.entries(groups).map(([category, { sum, count }]) => [
    category, Number((sum / count).toFixed(2)),
  ]));
}

// 4. Discounted price from price and discountPercentage
export const withDiscountedPrice = (products) => {
  return products.map(({ title, price, discountPercentage }) => ({
    title,
    price,
    discount: `${discountPercentage}%`,
    discountedPrice: Number((price * (1 - discountPercentage / 100)).toFixed(2)),
  }));
};
