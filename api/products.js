// API exercise: integrate a real API
// Open this URL in your browser first and read the JSON:
export const API_URL = process.env.API_URL ?? "https://dummyjson.com/products?limit=10";

// 1. Fetch the data
export async function getProducts(url = API_URL) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data.products;
}

// 2. List all product titles and prices
export const listTitlesAndPrices = (products) =>
  products.map(({ title, price }) => `${title}: ${price.toFixed(2)}`);

// 3. Average rating per category: reduce + grouping
export function averageRatingByCategory(products) {
  const grouped = products.reduce((acc, { category, rating }) => {
    const entry = acc[category] ?? { sum: 0, count: 0 };
    entry.sum += rating;
    entry.count += 1;
    acc[category] = entry;
    return acc;
  }, {});

  return Object.fromEntries(
    Object.entries(grouped).map(([category, { sum, count }]) => [
      category,
      Number((sum / count).toFixed(2)),
    ])
  );
}

// 4. Discounted price from price and discountPercentage
export const withDiscountedPrice = (products) =>
  products.map(({ title, price, discountPercentage }) => ({
    title,
    price,
    discount: `${discountPercentage}%`,
    discountedPrice: Number((price * (1 - discountPercentage / 100)).toFixed(2)),
  }));
