

const URL = "https://dummyjson.com/products?limit=10";

// 1. Fetch products
export async function getProducts(url) {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const data = await res.json();
  return data.products;
}

// 2. List titles and prices
export function listTitlesAndPrices(products) {
  return products.map(
    ({ title, price }) => `${title}: ${price.toFixed(2)}`
  );
}

// 3. Average rating per category
export function averageRatingByCategory(products) {
  const grouped = products.reduce((acc, { category, rating }) => {
    if (!acc[category]) {
      acc[category] = { sum: 0, count: 0 };
    }

    acc[category].sum += rating;
    acc[category].count++;

    return acc;
  }, {});

  return Object.fromEntries(
    Object.entries(grouped).map(([category, { sum, count }]) => [
      category,
      Number((sum / count).toFixed(2)),
    ])
  );
}

// 4. Calculate discounted prices
export function withDiscountedPrice(products) {
  return products.map((product) => ({
    ...product,
    discountedPrice: Number(
      (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
    ),
  }));
}

// 5. Run everything
const products = await getProducts(URL);

console.log(`${products.length} products`);

console.log("\n1. Titles and prices");
listTitlesAndPrices(products).forEach(console.log);

console.log("\n2. Average rating per category");
console.log(averageRatingByCategory(products));

console.log("\n3. Discounted prices");
withDiscountedPrice(products).forEach(
  ({ title, price, discountPercentage, discountedPrice }) => {
    console.log(
      `${title}: ${price.toFixed(2)} -${discountPercentage}% = ${discountedPrice.toFixed(2)}`
    );
  }
);
