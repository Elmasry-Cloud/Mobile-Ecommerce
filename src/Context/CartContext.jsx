import React, { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const cartContext = createContext();

export default function CartContextProvider({ children }) {
  const [added, setAdded] = useState(false);
  const [cartData, setCartData] = useState(() => {
    let data = localStorage.getItem("cartItems");
    return data ? JSON.parse(data) : [];
  });

  function addCart(product) {
    // console.log(product);
    setCartData((prev) => {
      if (prev.some((el) => el.id === product?.id)) {
        return prev;
      } else {
        product.count = 1;
        return [...prev, product];
      }
    });
  }

  function updateCount(index, step) {
    console.log(index);
    console.log(step);
    let dataClone = [...cartData];
    dataClone[index].count += step;
    setCartData(dataClone);
  }

  function deleteItemCart(product) {
    // console.log(index);
    let dataClone = [...cartData];
    let filterData = dataClone.filter((el) => el.id !== product?.id);
    // dataClone.splice(index, 1);
    // setCartData(dataClone);
    setCartData(filterData);
    toast.error("Removed from Cart!");
  }

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartData));
  }, [cartData]);

  return (
    <cartContext.Provider
      value={{
        updateCount,
        deleteItemCart,
        addCart,
        setCartData,
        cartData,
        setAdded,
        added,
      }}
    >
      {children}
    </cartContext.Provider>
  );
}
