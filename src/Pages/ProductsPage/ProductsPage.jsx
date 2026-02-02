import React, { useEffect, useState } from "react";
import "./ProductsPage.modules.css";
import Product from "../../components/Product/Product";
import ProductsData from "../../components/ProductsData/ProductsData";
import TranstionPage from "../../components/TranstionPage/TranstionPage";

export default function ProductsPage() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <TranstionPage>
        <h1 className="text-main text-5xl font-bold mb-12 text-center">
          All Products:
        </h1>
        <ProductsData />
      </TranstionPage>
    </>
  );
}
