import React, { useEffect, useState } from "react";
import "./WishlistPage.modules.css";
import Wishlist from "../../components/Wishlist/Wishlist";
import TranstionPage from "../../components/TranstionPage/TranstionPage";

export default function WishlistPage() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <TranstionPage>
        <Wishlist />
      </TranstionPage>
    </>
  );
}
