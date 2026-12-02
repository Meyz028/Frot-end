import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import GoodsGallery from "./components/GoodsGallery";

function App() {
  return (
    <div className="page">
      <Header fullName="Шмігель Макар Олегович" />
      <Content />
      <GoodsGallery />
    </div>
  );
}

export default App;
