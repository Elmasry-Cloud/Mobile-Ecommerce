import React, { useEffect, useState } from "react";
import "./ProductsData.modules.css";
import Product from "../Product/Product";

export default function ProductsData() {
  const [first, setfirst] = useState();
  let cat = ["tablets", "smartphones", "mobile-accessories"];

  useEffect(() => {}, []);

  return (
    <div>
      {cat.map((item, index) => (
        <div key={index}>
          <Product itemData={item} />
        </div>
      ))}
    </div>
  );
}
