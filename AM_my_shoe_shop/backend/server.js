import express from "express";
import { createClient } from "@supabase/supabase-js";
import cors from "cors";
import multer from "multer";

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());
app.use('/upload', express.static('upload'));

// ------------------------------------------------------
// 1. ตั้งค่าการเชื่อมต่อ Supabase
// (นำ URL และ Service Role Key หรือ Anon Key มาจากหน้า Project Settings -> API)
// ------------------------------------------------------
const SUPABASE_URL = "https://lmppwzjswgirxgpoonly.supabase.co"; 
const SUPABASE_KEY = "sb_publishable_WxT2EbwIpMcChQ6nHS8_jA_z73BrnFj"; 
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ตั้งค่า storage สำหรับ multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "upload"),
  filename: (req, file, cb) => cb(null, file.originalname)
});

const upload = multer({ storage });

// ------------------------------------------------------
// API Dashboard & Stats
// ------------------------------------------------------

// API ดึงจำนวนลูกค้า
app.get("/api/customers/total", async (req, res) => {
  try {
    const { count, error } = await supabase
      .from("customer")
      .select("id_customer", { count: "exact", head: true });

    if (error) throw error;
    res.json({ total_customers: count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// API shoe (จำนวนสินค้า)
app.get("/api/shoe/total", async (req, res) => {
  try {
    const { count, error } = await supabase
      .from("product")
      .select("id_product", { count: "exact", head: true });

    if (error) throw error;
    res.json({ total_shoe: count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// API unitorder (จำนวนออเดอร์)
app.get("/api/unitorder/total", async (req, res) => {
  try {
    const { count, error } = await supabase
      .from("order")
      .select("id_order", { count: "exact", head: true });

    if (error) throw error;
    res.json({ total_unitorder: count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// API priceorder (ยอดรวมราคาออเดอร์ทั้งหมด)
app.get("/api/priceorder/total", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("order")
      .select("amount");

    if (error) throw error;

    const total_priceorder = data.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    res.json({ total_priceorder });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ------------------------------------------------------
// API Customer
// ------------------------------------------------------

// ดึงข้อมูลลูกค้าพร้อม shipping
app.get("/api/customers", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("customer")
      .select(`
        id_customer,
        username,
        email,
        shipping (
          phone,
          address
        )
      `);

    if (error) throw error;

    // แปลง Format ให้โครงสร้างเหมือน MySQL LEFT JOIN เดิม
    const formattedData = data.map(c => ({
      id_customer: c.id_customer,
      username: c.username,
      email: c.email,
      phone: c.shipping?.[0]?.phone || null,
      address: c.shipping?.[0]?.address || null
    }));

    res.json(formattedData);
  } catch (err) {
    console.error("❌ Error fetching customers:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ------------------------------------------------------
// API File Upload
// ------------------------------------------------------
app.post("/api/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  res.json({ filename: req.file.originalname });
});

// ------------------------------------------------------
// API Products (CRUD)
// ------------------------------------------------------

// ดึงสินค้าทั้งหมด
app.get("/api/products", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("product")
      .select("id_product, name_product, sku, price, img, id_brand, id_style, id_sex");

    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// เพิ่มสินค้า
app.post("/api/products", async (req, res) => {
  const { name_product, sku, price, img, id_brand, id_style, id_sex } = req.body;
  try {
    const { error } = await supabase
      .from("product")
      .insert([{ name_product, sku, price, img, id_brand, id_style, id_sex }]);

    if (error) throw error;
    res.json({ message: "Product added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// แก้ไขสินค้า
app.put("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  const { name_product, sku, price, img, id_brand, id_style, id_sex } = req.body;
  try {
    const { error } = await supabase
      .from("product")
      .update({ name_product, sku, price, img, id_brand, id_style, id_sex })
      .eq("id_product", id);

    if (error) throw error;
    res.json({ message: "Product updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ลบสินค้า
app.delete("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { error } = await supabase
      .from("product")
      .delete()
      .eq("id_product", id);

    if (error) throw error;
    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ------------------------------------------------------
// API Orders & Admin
// ------------------------------------------------------

// API ดึงคำสั่งซื้อ (JOIN order, order_detail, shipping, product)
app.get("/api/orders", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("order_detail")
      .select(`
        quantity,
        size_order,
        order:id_order (
          id_order,
          amount,
          date_order,
          shipping:id_shipping (
            name,
            address
          )
        ),
        product:id_product (
          sku
        )
      `)
      .order("id_order", { foreignTable: "order", ascending: false });

    if (error) throw error;

    // Map ข้อมูลคืนให้มีคีย์เหมือน SQL Query เดิมเป๊ะๆ เพื่อไม่ให้กระทบ Frontend
    const formattedOrders = data.map(item => ({
      id_order: item.order?.id_order,
      customer_name: item.order?.shipping?.name || null,
      sku: item.product?.sku,
      quantity: item.quantity,
      amount: item.order?.amount,
      size_order: item.size_order,
      address: item.order?.shipping?.address || null,
      date_order: item.order?.date_order
    }));

    res.json(formattedOrders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// API ดึงข้อมูลแอดมิน
app.get("/api/admin", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("admin")
      .select("admin_name, email")
      .limit(1);

    if (error) throw error;
    res.json(data[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));