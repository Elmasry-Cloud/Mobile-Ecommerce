import React, { useContext, useEffect, useState } from "react";
import "./Wishlist.modules.css";
import { wishlistContext } from "../../Context/WishlistContext";
import { Toaster } from "react-hot-toast";

export default function Wishlist() {
  const [first, setfirst] = useState();
  let { wishlistData, deleteItem } = useContext(wishlistContext);
  useEffect(() => {}, []);

  return (
    <>
      <Toaster position="bottom-right" reverseOrder={false} />
      <div className="container mx-auto mb-24">
        <div className="cart-container p-8 bg-blu-400 md:w-2/4 mx-auto">
          <h1 className="text-5xl text-main font-bold pb-4 boder-b">
            Your Wishlist:
            <span className=" text-4xl font-semibold">
              {" "}
              {wishlistData?.length} Items
            </span>
          </h1>

          <div className="wish-box h-[400px] overflow-auto mt-16">
            {wishlistData?.map((item, index) => (
              <div
                key={item?.id}
                className="wish flex items-center gap-4 py-4 boder-b"
              >
                <div className="image w-[120px]">
                  <img src={item?.images[0]} alt={item?.title} />
                </div>
                <div className="info flex-2 text-2xl">
                  <h3 className="font-semibold">{item?.title}</h3>
                </div>
                <div className="action me-4">
                  <i
                    onClick={() => deleteItem(item)}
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
