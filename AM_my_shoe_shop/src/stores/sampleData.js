export const sampleData = {
  products: [
    { id: 1, name: 'iPhone 15 Pro', category: 'electronics', price: 45900, stock: 25, status: 'in_stock', image: '📱', description: 'สมาร์ทโฟนรุ่นล่าสุดจาก Apple' },
    { id: 2, name: 'MacBook Air M2', category: 'electronics', price: 42900, stock: 15, status: 'in_stock', image: '💻', description: 'โน้ตบุ๊คบางเบาประสิทธิภาพสูง' },
    { id: 3, name: 'เสื้อยืดคอตตอน', category: 'fashion', price: 590, stock: 120, status: 'in_stock', image: '👕', description: 'เสื้อยืดคุณภาพดี 100% คอตตอน' },
    { id: 4, name: 'รองเท้าผ้าใบ', category: 'fashion', price: 2490, stock: 45, status: 'out_of_stock', image: '👟', description: 'รองเท้าผ้าใบสำหรับวิ่งและออกกำลังกาย' },
    { id: 5, name: 'หม้อหุงข้าว', category: 'home', price: 3500, stock: 8, status: 'in_stock', image: '🍚', description: 'หม้อหุงข้าวไฟฟ้า 1.8 ลิตร' },
    { id: 6, name: 'ดัมเบล 5kg', category: 'sports', price: 890, stock: 0, status: 'out_of_stock', image: '🏋️', description: 'ดัมเบลสำหรับออกกำลังกาย' }
  ],
  orders: [
    { id: 'ORD-001', customer: 'สมชาย ใจดี', products: 'iPhone 15 Pro', quantity: 1, total: 45900, status: 'completed', date: '2024-09-25' },
    { id: 'ORD-002', customer: 'สมศรี รักงาน', products: 'เสื้อยืดคอตตอน x2', quantity: 2, total: 1180, status: 'pending', date: '2024-09-25' },
    { id: 'ORD-003', customer: 'วิชัย มั่นคง', products: 'MacBook Air M2', quantity: 1, total: 42900, status: 'processing', date: '2024-09-24' },
    { id: 'ORD-004', customer: 'นงลักษณ์ สวยงาม', products: 'รองเท้าผ้าใบ', quantity: 1, total: 2490, status: 'completed', date: '2024-09-24' },
    { id: 'ORD-005', customer: 'ประยุทธ เก่งมาก', products: 'หม้อหุงข้าว', quantity: 1, total: 3500, status: 'shipped', date: '2024-09-23' }
  ],
  customers: [
    { id: 1, name: 'สมชาย ใจดี', email: 'somchai@email.com', phone: '081-234-5678', totalSpent: 78900, status: 'active', joinDate: '2024-01-15' },
    { id: 2, name: 'สมศรี รักงาน', email: 'somsri@email.com', phone: '082-345-6789', totalSpent: 12500, status: 'active', joinDate: '2024-02-20' },
    { id: 3, name: 'วิชัย มั่นคง', email: 'wichai@email.com', phone: '083-456-7890', totalSpent: 45600, status: 'active', joinDate: '2024-03-10' },
    { id: 4, name: 'นงลักษณ์ สวยงาม', email: 'nongluck@email.com', phone: '084-567-8901', totalSpent: 8900, status: 'inactive', joinDate: '2024-04-05' },
    { id: 5, name: 'ประยุทธ เก่งมาก', email: 'prayut@email.com', phone: '085-678-9012', totalSpent: 23400, status: 'active', joinDate: '2024-05-12' }
  ]
};
