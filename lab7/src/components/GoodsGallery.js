import React from "react";
import GoodsCard from "./GoodsCard";

const goods = [
  { id: 1, name: "Яблуко", price: 15, image: process.env.PUBLIC_URL + "/images/apple.svg" },
  { id: 2, name: "Груша", price: 20, image: process.env.PUBLIC_URL + "/images/pear.svg" },
  { id: 3, name: "Виноград", price: 25, image: process.env.PUBLIC_URL + "/images/grape.svg" },
  { id: 4, name: "Персик", price: 18, image: process.env.PUBLIC_URL + "/images/peach.svg" },
  { id: 5, name: "Лимон", price: 12, image: process.env.PUBLIC_URL + "/images/lemon.svg" },
  { id: 6, name: "Апельсин", price: 22, image: process.env.PUBLIC_URL + "/images/orange.svg" },
];

function GoodsGallery() {
  return (
    <section>
      <h2>Галерея товарів</h2>
      <div className="gallery">
        {goods.map((g) => (
          <GoodsCard key={g.id} image={g.image} name={g.name} price={g.price} />
        ))}
      </div>
    </section>
  );
}

export default GoodsGallery;
