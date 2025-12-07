// server.js
import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
import multer from "multer";

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

app.use('/upload', express.static('upload'));

const db = await mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "software_shop",
});

// ตั้งค่า storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "upload"), // โฟลเดอร์เก็บรูป
  filename: (req, file, cb) => cb(null, file.originalname) // ใช้ชื่อไฟล์เดิม
});

const upload = multer({ storage });

// API ดึงจำนวนลูกค้า
app.get("/api/customers/total", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT COUNT(id_customer) AS total_customers
      FROM customer
    `);
    res.json(rows[0]);
  } catch (err) {
    console.error(err); // ดู error ใน terminal
    res.status(500).json({ error: "Server error" });
  }
});


// API shoe
app.get("/api/shoe/total", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT COUNT(id_product) AS total_shoe
      FROM product
    `);
    res.json(rows[0]);
  } catch (err) {
    console.error(err); // ดู error ใน terminal
    res.status(500).json({ error: "Server error" });
  }
});

// API uitorder
app.get("/api/unitorder/total", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT COUNT(id_order) AS total_unitorder
      FROM  \`order\` 
    `);
    res.json(rows[0]);
  } catch (err) {
    console.error(err); // ดู error ใน terminal
    res.status(500).json({ error: "Server error" });
  }
});


// API priceorder
app.get("/api/priceorder/total", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT SUM(amount) AS total_priceorder
      FROM \`order\` 
    `);
    res.json(rows[0]);
  } catch (err) {
    console.error(err); // ดู error ใน terminal
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




// ✅ ดึงข้อมูลลูกค้าพร้อม shipping
app.get("/api/customers", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        c.id_customer,
        c.username,
        c.email,
        s.phone,
        s.address
      FROM customer c
      LEFT JOIN shipping s ON c.id_customer = s.id_customer
    `);
    res.json(rows);
  } catch (err) {
    console.error("❌ Error fetching customers:", err);
    res.status(500).json({ error: "Server error" });
  }
});


app.post("/api/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  res.json({ filename: req.file.originalname }); // จะได้ชื่อไฟล์กลับไป frontend
});


// ✅ ดึงสินค้าทั้งหมด
app.get("/api/products", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id_product,
        name_product,
        sku,
        price,
        img,
        id_brand,
        id_style,
        id_sex
      FROM product
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ เพิ่มสินค้า
app.post("/api/products", async (req, res) => {
  const { name_product, sku, price, img, id_brand, id_style, id_sex } = req.body;
  try {
    await db.query(
      "INSERT INTO product (name_product, sku, price, img, id_brand, id_style, id_sex) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name_product, sku, price, img, id_brand, id_style, id_sex]
    );
    res.json({ message: "Product added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ แก้ไขสินค้า
app.put("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  const { name_product, sku, price, img, id_brand, id_style, id_sex } = req.body;
  try {
    await db.query(
      "UPDATE product SET name_product=?, sku=?, price=?, img=?, id_brand=?, id_style=?, id_sex=? WHERE id_product=?",
      [name_product, sku, price, img, id_brand, id_style, id_sex, id]
    );
    res.json({ message: "Product updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ ลบสินค้า
app.delete("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM product WHERE id_product=?", [id]);
    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});



// ✅ API ดึงคำสั่งซื้อ (เฉพาะคอลัมน์ที่ต้องการ)
app.get("/api/orders", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        o.id_order,
        s.name AS customer_name,
        p.sku,
        od.quantity,
        o.amount,
        od.size_order,
        s.address,
        o.date_order
      FROM \`order\` o
      JOIN order_detail od ON o.id_order = od.id_order
      JOIN shipping s ON o.id_shipping = s.id_shipping
      JOIN product p ON od.id_product = p.id_product
      ORDER BY o.date_order DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// ✅ API ดึงข้อมูลแอดมิน
app.get("/api/admin", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT admin_name, email 
      FROM admin 
      LIMIT 1
    `);
    res.json(rows[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});