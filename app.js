const sampleData = [
  { name: "Apple iPhone 15 128GB", store: "PChome 24h", price: 27900, rating: 4.7, shipping: "免運", url: "https://example.com/iphone-pchome" },
  { name: "Apple iPhone 15 128GB", store: "momo 購物網", price: 27590, rating: 4.8, shipping: "免運", url: "https://example.com/iphone-momo" },
  { name: "Apple iPhone 15 128GB", store: "蝦皮商城", price: 28150, rating: 4.6, shipping: "運費 60", url: "https://example.com/iphone-shopee" },
  { name: "Sony WH-1000XM5", store: "momo 購物網", price: 8990, rating: 4.9, shipping: "免運", url: "https://example.com/xm5-momo" },
  { name: "Sony WH-1000XM5", store: "博客來", price: 9380, rating: 4.7, shipping: "免運", url: "https://example.com/xm5-books" },
  { name: "Philips 全自動咖啡機 5400", store: "PChome 24h", price: 26888, rating: 4.5, shipping: "免運", url: "https://example.com/coffee-pchome" }
];

const listEl = document.getElementById("product-list");
const summaryEl = document.getElementById("summary");
const titleEl = document.getElementById("result-title");
const formEl = document.getElementById("search-form");
const inputEl = document.getElementById("search-input");
const sortEl = document.getElementById("sort-select");
const template = document.getElementById("card-template");
const chipEls = document.querySelectorAll(".chip");
const resetBtn = document.getElementById("reset-btn");

let visibleData = [...sampleData];

function formatPrice(num) {
  return `NT$ ${num.toLocaleString("zh-TW")}`;
}

function applySort(data) {
  const mode = sortEl.value;
  return [...data].sort((a, b) => {
    if (mode === "price-desc") return b.price - a.price;
    if (mode === "rating-desc") return b.rating - a.rating;
    return a.price - b.price;
  });
}

function searchProducts(rawKeyword) {
  const keyword = rawKeyword.trim().toLowerCase();
  visibleData = keyword
    ? sampleData.filter((item) => item.name.toLowerCase().includes(keyword))
    : [...sampleData];
  titleEl.textContent = keyword ? `「${rawKeyword.trim()}」的比價結果` : "熱門商品";
  render(visibleData);
}

function render(data) {
  listEl.innerHTML = "";
  const sorted = applySort(data);

  sorted.forEach((item) => {
    const node = template.content.cloneNode(true);
    node.querySelector(".name").textContent = item.name;
    node.querySelector(".store").textContent = `通路：${item.store}`;
    node.querySelector(".price").textContent = formatPrice(item.price);
    node.querySelector(".meta").textContent = `評分：${item.rating} ｜ ${item.shipping}`;
    const link = node.querySelector(".buy-link");
    link.href = item.url;
    listEl.appendChild(node);
  });

  if (sorted.length) {
    const cheapest = sorted.reduce((min, cur) => (cur.price < min.price ? cur : min), sorted[0]);
    summaryEl.textContent = `共 ${sorted.length} 筆結果，最低價為 ${formatPrice(cheapest.price)}（${cheapest.store}）。`;
  } else {
    summaryEl.textContent = "沒有符合的商品，請嘗試不同關鍵字。";
  }
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  searchProducts(inputEl.value);
});

chipEls.forEach((chipEl) => {
  chipEl.addEventListener("click", () => {
    const keyword = chipEl.dataset.keyword || "";
    inputEl.value = keyword;
    searchProducts(keyword);
  });
});

resetBtn.addEventListener("click", () => {
  inputEl.value = "";
  searchProducts("");
});

sortEl.addEventListener("change", () => render(visibleData));

render(visibleData);
