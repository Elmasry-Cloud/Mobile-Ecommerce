import React, { useContext, useEffect, useState } from "react";
import "./TopNavBar.modules.css";
import { Link } from "react-router";
import { cartContext } from "../../Context/CartContext";
import { wishlistContext } from "../../Context/WishlistContext";

export default function TopNavBar() {
  const [first, setfirst] = useState();
  let { cartData } = useContext(cartContext);
  let { wishlistData } = useContext(wishlistContext);
  useEffect(() => {}, []);

  return (
    <>
      <div className="content container mx-auto px-16 bg-white flex items-center justify-between py-8 ">
        <Link to={"/"} className="logo flex items-center gap-5">
          <div className="cartlogo relative">
            <i className="fa-solid fa-cart-shopping fa-2xl text-white"></i>
          </div>
          <h1>
            Masr <span className="main font-bold">Store</span>
          </h1>
        </Link>
        <div className="icon flex items-center gap-3">
          <Link to={"/cartPage"} className="item relative cursor-pointer">
            <i className="fa-solid fa-cart-shopping fa-xl"></i>
            <span className="count flex items-center justify-center absolute">
              {cartData?.length}
            </span>
          </Link>
          <Link to={"/wishlistPage"} className="item relative cursor-pointer">
            <i className="fa-solid fa-heart fa-xl"></i>
            <span className="count flex items-center justify-center absolute">
              {wishlistData?.length}
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}
