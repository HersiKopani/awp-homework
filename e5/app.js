// E5 (Lectures 1 and 4): product catalogue in the browser
const API_URL = window.API_URL ?? "https://dummyjson.com/products?limit=10";

const $ = (id) => document.getElementById(id);
let products;

// 1. load(): show "Loading..." in #status, then fetch API_URL
//    with a 5 s timeout: fetch(API_URL, { signal: AbortSignal.timeout(5000) })
//    if !res.ok throw new Error(`HTTP ${res.status}`)
//    save the products array, then fillCategories() and render()
//    on error: #status = "Could not load products: HTTP 500", class "error"
async function load() {
  const status = $("status");
  status.textContent = "Loading...";

  try {
    const response = await fetch(API_URL, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    ({ products } = await response.json());
    fillCategories();
    render();
  } catch (error) {
    status.textContent = `Could not load products: ${error.message}`;
    status.classList.add("error");
  }
}

// 2. fillCategories(): add one <option> per category to #category
//    unique and sorted: [...new Set(...)].toSorted(); new Option(text, value)
function fillCategories() {
  const categories = [...new Set(products.map(({ category }) => category))].toSorted();
  const select = $("category");
  for (const category of categories) select.add(new Option(category, category));
}

// 3. visible(): the products to show, WITHOUT changing `products`
//    - #category: keep only that category (empty = all)
//    - #search: title contains the text (ignore upper/lower case)
//    - #sort: "price-asc" / "price-desc" with toSorted
function visible() {
  const category = $("category").value;
  const search = $("search").value.toLowerCase();
  const sort = $("sort").value;
  const matches = products.filter((product) =>
    (!category || product.category === category) && product.title.toLowerCase().includes(search),
  );

  if (sort === "price-asc") return matches.toSorted((a, b) => a.price - b.price);
  if (sort === "price-desc") return matches.toSorted((a, b) => b.price - a.price);
  return matches;
}

// 4. render(): #status = "2 of 10 products" (or "No products found")
//    one <li> per product: "Red Lipstick - 12.99 - rating 4.36"
//    use document.createElement + textContent (not innerHTML)
//    and $("list").replaceChildren(...items)
function render() {
  if (!products) return;

  const matches = visible();
  $("status").textContent = matches.length
    ? `${matches.length} of ${products.length} products`
    : "No products found";

  const items = matches.map(({ title, price, rating }) => {
    const item = document.createElement("li");
    item.textContent = `${title} - ${price.toFixed(2)} - rating ${rating}`;
    return item;
  });
  $("list").replaceChildren(...items);
}

for (const id of ["search", "category", "sort"]) $(id).addEventListener("input", render);
load();
