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
