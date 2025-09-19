const products = [
  { id: 1, name: "Wireless Earbuds 🎧", price: 15999, category: "tech", img: "airpods.webp" },
  { id: 2, name: "Face Serum ✨", price: 1099, category: "skincare", img: "serum.avif" },
  { id: 3, name: "Python Programming Book 📘", price: 3699, category: "books", img: "python.jpg" },
  { id: 4, name: "Trendy Handbag 👜", price: 1999, category: "fashion", img: "bag.jpg" },
  { id: 5, name: "Smart Watch ⌚", price: 20999, category: "tech", img: "watch.webp" },
  { id: 6, name: "Sunscreen Lotion 🌞", price: 1599, category: "skincare", img: "suns.jpeg" },
  { id: 7, name: "Cotton Kurti 👗", price: 1099, category: "fashion", img: "kurti.jpg" },
  { id: 8, name: "Data Science with Python 📊", price: 4850, category: "books", img: "book.webp" }
];

const container = document.getElementById("productsContainer");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");

function displayProducts(items) {
  container.innerHTML = "";
  items.forEach(p => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <button class="add-btn">Add to Cart 🛒</button>
      </div>
    `;
  });
}

function filterAndSort() {
  let filtered = [...products];

  // Filter by category
  const cat = categoryFilter.value;
  if (cat !== "all") {
    filtered = filtered.filter(p => p.category === cat);
  }

  // Sort by price
  if (sortPrice.value === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortPrice.value === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayProducts(filtered);
}

categoryFilter.addEventListener("change", filterAndSort);
sortPrice.addEventListener("change", filterAndSort);

// Initial load
displayProducts(products);
