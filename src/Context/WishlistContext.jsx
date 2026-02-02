import React, { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const wishlistContext = createContext();

export default function WishlistContextProvider({ children }) {
  const [wishlistData, setWishlistData] = useState(() => {
    let data = localStorage.getItem("wishlists");
    return data ? JSON.parse(data) : [];
  });

  function addWishlist(product) {
    setWishlistData((prev) => {
      if (prev.some((el) => el.id === product?.id)) {
        return prev;
      } else {
        return [...prev, product];
      }
    });
  }

  function deleteItem(product) {
    console.log(product);

    let dataClone = [...wishlistData];
    let filterData = dataClone.filter((el) => el.id !== product?.id);

    setWishlistData(filterData);
    toast.error("Removed from Wishlist!");
  }

  // console.log(wishlistData);

  useEffect(() => {
    localStorage.setItem("wishlists", JSON.stringify(wishlistData));
  }, [wishlistData]);

  return (
    <wishlistContext.Provider
      value={{ setWishlistData, addWishlist, wishlistData, deleteItem }}
    >
      {children}
    </wishlistContext.Provider>
  );
}
