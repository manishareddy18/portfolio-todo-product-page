const products = [
  { name: "Phone", price: 30000, rating: 4.5 },
  { name: "Laptop", price: 60000, rating: 4.8 },
  { name: "Tablet", price: 20000, rating: 4.2 },
];

function renderProducts() {
  const sortBy = document.getElementById("sort").value;
  let sorted = [...products];
  if (sortBy === "price") sorted.sort((a, b) => a.price - b.price);
  if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);

  const container = document.getElementById("productList");
  container.innerHTML = "";
  sorted.forEach(p => {
    const div = document.createElement("div");
    div.innerHTML = `<strong>${p.name}</strong><br>Price: ₹${p.price}<br>Rating: ${p.rating}`;
    container.appendChild(div);
  });
}

renderProducts();
