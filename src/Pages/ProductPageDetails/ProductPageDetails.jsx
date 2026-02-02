import React, { useEffect, useState } from "react";
import "./ProductPageDetails.modules.css";
import ProductDetails from "../../components/ProductDetails/ProductDetails";
import TranstionPage from "../../components/TranstionPage/TranstionPage";

export default function ProductPageDetails() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <TranstionPage>
        <ProductDetails />
      </TranstionPage>
    </>
  );
}
