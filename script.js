const cartItems = document.getElementById("cartItems");
const totalDisplay = document.getElementById("total");

let total = 0;

function addToCart(product, price) {
  const li = document.createElement("li");
  li.textContent = product + " - $" + price;
  cartItems.appendChild(li);

  total += price;
  totalDisplay.textContent = total;
}

function buyNow() {
  if (total === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Purchase successful! Total paid: $" + total);
    cartItems.innerHTML = "";
    total = 0;
    totalDisplay.textContent = total;
  }
}
let products = [
  { name: "Smartphone", price: 250, category: "Electronics" },
  { name: "Laptop", price: 800, category: "Computers" },
  { name: "Headphones", price: 60, category: "Accessories" }
];

// let total = 0;

function renderProducts(list) {
  const container = document.getElementById("products");
  container.innerHTML = "";
  list.forEach(p => {
    container.innerHTML += `
      <div class="product" data-category="${p.category}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${p.price}, '${p.name}')">Add</button>
      </div>`;
  });
}

renderProducts(products);

function addToCart(price, name) {
  total += price;
  document.getElementById("total").textContent = total;
  document.getElementById("cartItems").innerHTML += `<li>${name} - $${price}</li>`;
}

function buyNow() {
  alert("Order placed! Total: $" + total);
  total = 0;
  document.getElementById("total").textContent = 0;
  document.getElementById("cartItems").innerHTML = "";
}

function filterCategory(cat) {
  if (cat === "all") renderProducts(products);
  else renderProducts(products.filter(p => p.category === cat));
}

function searchProducts() {
  const value = document.getElementById("search").value.toLowerCase();
  renderProducts(products.filter(p => p.name.toLowerCase().includes(value)));
}

function addProduct() {
  const name = pname.value;
  const price = Number(pprice.value);
  const category = pcategory.value;
  products.push({ name, price, category });
  renderProducts(products);
}

function showSection(id) {
  document.querySelectorAll(".box").forEach(b => b.classList.add("hidden"));
  if (document.getElementById(id)) document.getElementById(id).classList.remove("hidden");
}

function login() {
  alert("Login successful (demo)");
}
fetch("http://localhost:3000/products")
  .then(res => res.json())
  .then(data => {
    products = data;
    renderProducts(products);
  });
import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Load data
const productsFile = "./data/products.json";
const usersFile = "./data/users.json";

const readData = (file) => JSON.parse(fs.readFileSync(file));
const writeData = (file, data) =>
  fs.writeFileSync(file, JSON.stringify(data, null, 2));

// ✅ Get all products
app.get("/products", (req, res) => {
  res.json(readData(productsFile));
});

// ✅ Add product (Admin)
app.post("/products", (req, res) => {
  const products = readData(productsFile);
  products.push(req.body);
  writeData(productsFile, products);
  res.json({ message: "Product added" });
});

// ✅ Login (Demo)
app.post("/login", (req, res) => {
  const users = readData(usersFile);
  const user = users.find(u => u.username === req.body.username);
  if (user) res.json({ success: true });
  else res.status(401).json({ success: false });
});

// ✅ Order
app.post("/order", (req, res) => {
  res.json({
    message: "Order received",
    total: req.body.total
  });
});

app.listen(PORT, () => {
  console.log(`✅ Pro Store backend running on http://localhost:${PORT}`);
});
