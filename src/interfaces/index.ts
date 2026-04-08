// Medidas opcionales para algunos productos del catalogo.
export interface Dimensions {
  width?: number;
  height?: number;
  depth?: number;
}

// Direccion base asociada a cada usuario.
export interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
}

// Modelo principal para los productos de la tienda.
export interface Product {
  sku: string;
  name: string;
  brand: string;
  quantity: number;
  price: number;
  isActive: boolean;
  category: string;
  imageUrl: string;
  createdAt: string;
  tags?: string[];
  dimensions?: Dimensions;
  description?: string;
}

// Modelo principal para los usuarios del sistema.
export interface User {
  id: string;
  fullName: string;
  email: string;
  isActive: boolean;
  role: string;
  address: Address;
  createdAt: string;
  tags?: string[];
  description?: string;
}
