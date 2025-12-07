export interface Product {
  id: string
  name: string
  price: number
  image: string
  description?: string // ไม่บังคับ
}

export interface CartItem extends Product {
  quantity: number
}
