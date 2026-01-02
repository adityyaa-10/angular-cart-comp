export interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  instock: boolean;
  category: string;
  img: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    price: 999.99,
    rating: 4.5,
    instock: true,
    category: 'electronics',
    img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
  },
  {
    id: 2,
    name: 'Smartphone',
    price: 699.99,
    rating: 4.8,
    instock: true,
    category: 'electronics',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
  },
  {
    id: 3,
    name: 'Gaming Chair',
    price: 299.99,
    rating: 4.2,
    instock: true,
    category: 'furniture',
    img: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400',
  },
  {
    id: 4,
    name: 'Desk',
    price: 199.99,
    rating: 3.8,
    instock: false,
    category: 'furniture',
    img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
  },
  {
    id: 5,
    name: 'Headphones',
    price: 149.99,
    rating: 4.6,
    instock: true,
    category: 'electronics',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: 6,
    name: 'Table Lamp',
    price: 49.99,
    rating: 3.2,
    instock: true,
    category: 'furniture',
    img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
];
