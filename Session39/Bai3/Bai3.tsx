export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 15",
    price: 25000000,
    description: "Điện thoại iPhone 15 mới nhất",
    imageUrl: "https://res.cloudinary.com/demo/image/upload/iphone.jpg",
  },
  {
    id: 2,
    name: "MacBook Pro",
    price: 40000000,
    description: "Laptop mạnh mẽ cho developer",
    imageUrl: "https://res.cloudinary.com/demo/image/upload/macbook.jpg",
  },
  {
    id: 3,
    name: "AirPods Pro",
    price: 6000000,
    description: "Tai nghe chống ồn cao cấp",
    imageUrl: "https://res.cloudinary.com/demo/image/upload/airpods.jpg",
  },
];
