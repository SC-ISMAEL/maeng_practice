import React from "react";
import "./App.css";
import ProductCard from "./ProductCard";

function App() {
  // Array of product objects
  const products = [
    {
      image: "  https://cdn.phonebooky.com/blog/wp-content/uploads/2021/08/05113117/BKY-JT-MilkTea-01726.jpg",
      name: "Milk Tea",
      price: 35.00,
      description: "Delicious milk tea with a variety of flavors and toppings, perfect for a refreshing treat.",
    },
    {
      image: "https://static.vecteezy.com/system/resources/previews/022/006/963/large_2x/ice-cream-illustration-background-generative-ai-photo.jpeg",
      name: "Ice Cream",
      price: 25.00,
      description: "Creamy and delightful ice cream available in multiple flavors, ideal for a hot day.",
    },
    {
      image: "https://img.freepik.com/premium-photo/glass-sweet-coconut-water-coconut-fragrance_51195-5278.jpg?w=2000",
      name: "Buko Shake",
      price: 45.00,
      description: "Tasty buko shake made with fresh coconut, perfect for a tropical refreshment.",
    },
    {
      image: "http://images.summitmedia-digital.com/spotph/images/2023/04/21/halo-halo-1200-1682007650.jpg",
      name: "Halo-Halo",
      price: 50.00,
      description: "A traditional Filipino dessert with a mix of shaved ice, evaporated milk, and various ingredients like fruits and jellies.",
    },
    {
      image: "https://tse1.mm.bing.net/th/id/OIP.yoWl1dLt-Riv8bGf-E6-LwHaFj?pid=Api&P=0&h=180&w=180",
      name: "Cookies",
      price: 120.00,
      description: "Freshly baked cookies with a variety of flavors, perfect for snacking or dessert.",
    },
    {
      image: "https://almostnordic.com/wp-content/uploads/2022/08/buko-pie-recipe.jpg",
      name: "Buko Pie",
      price: 100.00,
      description: "A delicious pie made with fresh coconut, a classic Filipino dessert.",
    },
  ];

  return (
    <div className="app">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          image={product.image}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
}

export default App;
