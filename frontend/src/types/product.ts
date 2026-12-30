export interface Product {
  id: string
  name: string
  description: string
  price: number
  active: boolean
  imageUrl?: string | null
  createdAt: string
  updatedAt: string
}

export interface ProductListResponse {
  success: boolean
  data: Product[]
}