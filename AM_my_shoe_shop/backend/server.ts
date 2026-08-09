import { createClient } from "@supabase/supabase-js";

// ======================================================
// SUPABASE CONFIG
// ======================================================

const SUPABASE_URL = "https://lmppwzjswgirxgpoonly.supabase.co";
const SUPABASE_KEY = "sb_publishable_WxT2EbwIpMcChQ6nHS8_jA_z73BrnFj";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ======================================================
// DASHBOARD
// ======================================================

export async function getTotalCustomers() {
  const { count, error } = await supabase
    .from("customer")
    .select("id_customer", { count: "exact", head: true });

  if (error) {
    console.error("Customer total error:", error);
    throw error;
  }
  return count || 0;
}

export async function getTotalShoes() {
  const { count, error } = await supabase
    .from("product")
    .select("id_product", { count: "exact", head: true });

  if (error) {
    console.error("Shoe total error:", error);
    throw error;
  }
  return count || 0;
}

export async function getTotalOrders() {
  const { count, error } = await supabase
    .from("order")
    .select("id_order", { count: "exact", head: true });

  if (error) {
    console.error("Order total error:", error);
    throw error;
  }
  return count || 0;
}

export async function getTotalOrderPrice() {
  const { data, error } = await supabase
    .from("order")
    .select("amount");

  if (error) {
    console.error("Order price error:", error);
    throw error;
  }

  return (data || []).reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );
}

// ======================================================
// CUSTOMER
// ======================================================

export async function getCustomers() {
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

  if (error) {
    console.error("Get customers error:", error);
    throw error;
  }

  return (data || []).map((customer: any) => ({
    id_customer: customer.id_customer,
    username: customer.username,
    email: customer.email,
    phone: customer.shipping?.[0]?.phone || null,
    address: customer.shipping?.[0]?.address || null,
  }));
}

// ======================================================
// STORAGE (ปรับปรุงให้จัดการชื่อไฟล์ไม่ให้สับสน)
// ======================================================

const STORAGE_BUCKET = "product-images";

export async function uploadImage(file: File) {
  // สุ่มชื่อไฟล์ป้องกันชื่อซ้ำ และตัดอักขระพิเศษ
  const cleanFileName = file.name.replace(/[^a-zA-Z0-9.]/g, "_");
  const fileName = `${Date.now()}_${cleanFileName}`;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(fileName, file, {
      contentType: file.type,
      upsert: true,
    });

  if (error) {
    console.error("❌ Upload image error:", error);
    throw error;
  }

  const { data } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(fileName);

  // ส่งคืนเฉพาะชื่อไฟล์หลัก เพื่อนำไปเซฟลงคอลัมน์ img ของตาราง product
  return fileName;
}

export async function deleteImage(filename: string) {
  if (!filename) return true;
  const cleanName = filename.split("/").pop();
  if (!cleanName) return true;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .remove([cleanName]);

  if (error) {
    console.error("Delete image error:", error);
    throw error;
  }

  return true;
}

// ======================================================
// PRODUCTS (แก้ไข payload สำหรับเพิ่ม/แก้ไข)
// ======================================================

export async function getProducts() {
  const { data, error } = await supabase
    .from("product")
    .select(`
      id_product,
      name_product,
      sku,
      price,
      img,
      id_brand,
      id_style,
      id_sex
    `)
    .order("id_product", { ascending: false });

  if (error) {
    console.error("Get products error:", error);
    throw error;
  }

  return data || [];
}

export async function getProductById(id: string | number) {
  const { data, error } = await supabase
    .from("product")
    .select(`
      id_product,
      name_product,
      sku,
      price,
      img,
      id_brand,
      id_style,
      id_sex
    `)
    .eq("id_product", id)
    .single();

  if (error) {
    console.error("Get product error:", error);
    throw error;
  }

  return data;
}

// เพิ่มสินค้า (แก้ payload ป้องกัน undefined)
export async function addProduct(product: {
  name_product: string;
  sku: string;
  price: number;
  img?: string | null;
  id_brand?: number | null;
  id_style?: number | null;
  id_sex?: number | null;
}) {
  const payload: any = {
    name_product: product.name_product,
    sku: product.sku,
    price: Number(product.price),
    img: product.img || null,
  };

  // แนบ FK ก็ต่อเมื่อมีการส่งค่ามาจริง
  if (product.id_brand) payload.id_brand = product.id_brand;
  if (product.id_style) payload.id_style = product.id_style;
  if (product.id_sex) payload.id_sex = product.id_sex;

  const { data, error } = await supabase
    .from("product")
    .insert([payload])
    .select()
    .single();

  if (error) {
    console.error("❌ Add product error:", error);
    throw error;
  }

  return data;
}

// แก้ไขสินค้า
export async function updateProduct(
  id: string | number,
  product: {
    name_product: string;
    sku: string;
    price: number;
    img?: string | null;
    id_brand?: number | null;
    id_style?: number | null;
    id_sex?: number | null;
  }
) {
  const payload: any = {
    name_product: product.name_product,
    sku: product.sku,
    price: Number(product.price),
    img: product.img || null,
  };

  if (product.id_brand) payload.id_brand = product.id_brand;
  if (product.id_style) payload.id_style = product.id_style;
  if (product.id_sex) payload.id_sex = product.id_sex;

  const { data, error } = await supabase
    .from("product")
    .update(payload)
    .eq("id_product", id)
    .select()
    .single();

  if (error) {
    console.error("❌ Update product error:", error);
    throw error;
  }

  return data;
}

// ลบสินค้า
export async function deleteProduct(id: string | number) {
  const { data: product, error: findError } = await supabase
    .from("product")
    .select("img")
    .eq("id_product", id)
    .single();

  if (findError) {
    console.error("Find product error:", findError);
    throw findError;
  }

  const { error: deleteError } = await supabase
    .from("product")
    .delete()
    .eq("id_product", id);

  if (deleteError) {
    console.error("Delete product error:", deleteError);
    throw deleteError;
  }

  if (product?.img) {
    await deleteImage(product.img);
  }

  return true;
}

// ======================================================
// ORDERS
// ======================================================

export async function getOrders() {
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
    .order("id_order", {
      foreignTable: "order",
      ascending: false,
    });

  if (error) {
    console.error("Get orders error:", error);
    throw error;
  }

  const orders: any[] = data || [];

  return orders.map((item) => ({
    id_order: item.order?.id_order || null,
    customer_name: item.order?.shipping?.name || null,
    sku: item.product?.sku || null,
    quantity: item.quantity || 0,
    amount: item.order?.amount || 0,
    size_order: item.size_order || null,
    address: item.order?.shipping?.address || null,
    date_order: item.order?.date_order || null,
  }));
}