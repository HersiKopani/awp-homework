const API_URL = "https://dummyjson.com/products?limit=10";

const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
const status = document.querySelector("#status");
const list = document.querySelector("#list");

let products = [];

async function load() {
  status.className = "";
  status.textContent = "Loading...";
  try {
    const res = await fetch(API_URL, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    ({ products } = await res.json());
    fillCategories();
    render();
  } catch (err) {
    status.textContent = `Could not load products: ${err.message}`;
    status.className = "error";
  }
}

function fillCategories() {
  const cats = [...new Set(products.map((p) => p.category))].toSorted();
  category.replaceChildren(new Option("All categories", ""));
  cats.forEach((c) => category.append(new Option(c, c)));
}

function visible() {
  const q = search.value.trim().toLowerCase();
  const filtered = products
    .filter((p) => !category.value || p.category === category.value)
    .filter((p) => p.title.toLowerCase().includes(q));
  if (sort.value === "price-asc") return filtered.toSorted((a, b) => a.price - b.price);
  if (sort.value === "price-desc") return filtered.toSorted((a, b) => b.price - a.price);
  return filtered;
}

function render() {
  const items = visible();
  status.textContent = items.length
    ? `${items.length} of ${products.length} products`
    : "No products found";
  list.replaceChildren(
    ...items.map((p) => {
      const li = document.createElement("li");
      li.textContent = `${p.title} - ${p.price} - rating ${p.rating}`;
      return li;
    })
  );
}

search.addEventListener("input", render);
category.addEventListener("change", render);
sort.addEventListener("change", render);
load();
