import React, { useEffect, useState } from "react";
import "./Home.modules.css";
import MainSlider from "../MainSlider/MainSlider";
// import Product from "../Product/Product";
import ProductsData from "../ProductsData/ProductsData";

// tablets
// smartphones
// mobile-accessories

export default function Home() {
  const [first, setfirst] = useState();

  // let cat = ["tablets", "smartphones", "mobile-accessories"];

  useEffect(() => {}, []);

  return (
    <div>
      <MainSlider />
      <ProductsData />
    </div>
  );
}
