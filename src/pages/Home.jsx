import React from "react";
import ProductCarousel from "../components/ProductCarousel";

function Home() {
  return (
    <div>
      <h1>Welcome to SPC</h1>
      <ProductCarousel category="laptops" />
      <ProductCarousel category="desktops" />
    </div>
  );
}

export default Home;
