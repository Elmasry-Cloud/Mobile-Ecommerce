import React, { useContext, useEffect, useState } from "react";
import "./Cart.modules.css";
import { cartContext } from "../../Context/CartContext";
import { Toaster } from "react-hot-toast";

export default function Cart() {
  const [first, setfirst] = useState();

  let { cartData, deleteItemCart, updateCount } = useContext(cartContext);
  // console.log(cartData);

  useEffect(() => {}, []);

  return (
    <>
      <Toaster position="bottom-right" reverseOrder={false} />
      <div className="container mx-auto mb-24">
        <div className="cart-container p-8 bg-blu-400 md:w-2/4 mx-auto">
          <h1 className="text-5xl text-main font-bold pb-4 boder-b">
            Your Cart:
            <span className=" text-4xl font-semibold">
              {" "}
              {cartData?.length} Items
            </span>
          </h1>
          <div className="cart-box h-[400px] overflow-auto mt-16">
            {cartData?.map((item, index) => (
              <div
                key={item?.id}
                className="cart flex items-center gap-4 py-4 boder-b"
              >
                <div className="image w-[120px]">
                  <img src={item?.images[0]} alt={item?.title} />
                </div>
                <div className="info flex-2 text-2xl">
                  <h3 className="font-semibold">{item?.title}</h3>
                  <h5 className="text-gray-500 my-2">$ {item?.price}</h5>
                  <div className="count flex items-center">
                    <span
                      onClick={() =>
                        item?.count <= 1
                          ? deleteItemCart(item)
                          : updateCount(index, -1)
                      }
                      className="dec"
                    >
                      -
                    </span>
                    <span className="count text-main px-4">{item?.count}</span>
                    <span onClick={() => updateCount(index, 1)} className="inc">
                      +
                    </span>
                  </div>
                </div>
                <div className="action me-4">
                  <i
                    onClick={() => deleteItemCart(item)}
                    className="fa-solid fa-trash-can fa-2xl cursor-pointer text-red-500"
                  ></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
