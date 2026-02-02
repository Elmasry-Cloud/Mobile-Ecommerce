import React, { useEffect, useState } from "react";
import "./BottomNavBar.modules.css";
import { NavLink } from "react-router";

export default function BottomNavBar() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <div className="content container mx-auto px-16 bg-main flex items-center justify-between py-8">
        <div className="left text-white">
          <ul className="list-none flex items-center gap-3">
            <li className="isactive relative">
              <NavLink className="pb-1" to={"/"}>
                Home
              </NavLink>
            </li>
            <li className="isactive relative">
              <NavLink className="pb-1" to={"/productPage"}>
                Products
              </NavLink>
            </li>
            <li className="isactive relative">
              <NavLink className="pb-1" to={"/wishlistPage"}>
                Wishlist
              </NavLink>
            </li>
            <li className="isactive relative">
              <NavLink className="pb-1" to={"/CartPage"}>
                Cart
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="right cursor-pointer flex items-center justify-center gap-3 text-white">
          <i className="fa-solid fa-bars"></i>
          <h3>Browse Category</h3>
          <i className="fa-solid fa-angle-down"></i>
        </div>
      </div>
    </>
  );
}
