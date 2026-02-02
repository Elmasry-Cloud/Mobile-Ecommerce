import React, { useEffect, useState } from "react";
import "./CartPage.modules.css";
import Cart from "../../components/Cart/Cart";
import TranstionPage from "../../components/TranstionPage/TranstionPage";

export default function CartPage() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <TranstionPage>
        <Cart />
      </TranstionPage>
    </>
  );
}
