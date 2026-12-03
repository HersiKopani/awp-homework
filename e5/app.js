// E5 (Lectures 1 and 4): product catalogue in the browser
const API_URL = window.API_URL ?? "https://dummyjson.com/products?limit=10";

const $ = (id) => document.getElementById(id);
let products = [];
async function load() {
  const status = $("status");
  status.className = "";
  status.textContent = "Loading...";

  try {
    const res = await fetch(API_URL, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    products = data.products;
    fillCategories();
    render();
  } catch (err) {
    status.textContent = `Could not load products: ${err.message}`;
    status.className = "error";
  }
}
function fillCategories() {
  const categories = [...new Set(products.map((p) => p.category))].toSorted();
  const select = $("category");
  for (const cat of categories) {
    select.add(new Option(cat, cat));
  }
}
function visible() {
  const category = $("category").value;
  const query = $("search").value.trim().toLowerCase();
  const sort = $("sort").value;

  let list = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!query || p.title.toLowerCase().includes(query))
  );

  if (sort === "price-asc") {
    list = list.toSorted((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    list = list.toSorted((a, b) => b.price - a.price);
  }

  return list;
}
function render() {
  const shown = visible();
  const status = $("status");
  status.className = "";
  status.textContent =
    shown.length === 0
      ? "No products found"
      : `${shown.length} of ${products.length} products`;

  const items = shown.map((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.title} - ${p.price} - rating ${p.rating}`;
    return li;
  });

  $("list").replaceChildren(...items);
}

for (const id of ["search", "category", "sort"]) $(id).addEventListener("input", render);
load();