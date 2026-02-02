import React, { useContext, useEffect, useState } from "react";
import "./Product.modules.css";
import axios from "axios";
import { Link } from "react-router";
import Loader from "../Loader/Loader";
import { cartContext } from "../../Context/CartContext";
import { wishlistContext } from "../../Context/WishlistContext";
import toast, { Toaster } from "react-hot-toast";

// tablets
// smartphones
// mobile-accessories
export default function Product({ itemData }) {
  const [dataProducts, setDataProducts] = useState(null);
  const [error, setError] = useState(false);

  const [addWish, setAddWish] = useState(false);
  const [added, setAdded] = useState(false);
  // const [added, setAdded] = useState(() => {
  //   let da = localStorage.getItem("adc");
  //   return da ? da : false;
  // });

  // const [currentP, setCurrentP] = useState(null);

  const [errMessage, setErrMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Context
  let { cartData, setCartData, addCart, deleteItemCart } =
    useContext(cartContext);
  let { addWishlist, deleteItem, wishlistData } = useContext(wishlistContext);

  function addItemToCart(product) {
    if (added && cartData.some((el) => el.id === product?.id)) {
      // setAdded(false);
      console.log("remove");
      deleteItemCart(product);
      // toast.error("Removed from Cart!");
    } else {
      console.log("add");
      setAdded(true);

      addCart(product);
      toast.success("Added To Cart!");
    }
    // addCart(product);
  }
  function addItemToWishlist(product) {
    if (addWish && wishlistData.some((el) => el.id === product?.id)) {
      // setAddWish(false);
      console.log("remove");
      deleteItem(product);
      // toast.error("Removed from Wishlist!");
    } else {
      console.log("add");
      setAddWish(true);

      addWishlist(product);
      toast.success("Added To Wishlist!");
    }
  }
  // console.log(added);

  // console.log(itemData);
  async function getProducts() {
    setIsLoading(true);
    let data = await axios
      .get(`https://dummyjson.com/products/category/${itemData}`)
      .then(({ data }) => {
        // console.log(data.products);
        setDataProducts(data?.products);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(true);
        // console.log(err?.message);
        setErrMessage(err?.message);
        setIsLoading(false);
      });
  }
  // console.log(dataProducts);
  // console.log(errMessage);
  // console.log(error);

  // cartData.some((el) => el.id === pro?.id)

  useEffect(() => {
    getProducts();
    // localStorage.setItem("adc", added);
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <Toaster position="bottom-right" reverseOrder={false} />
      <div className="container mx-auto mb-24">
        {/* {error ? (
          <div
            class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400"
            role="alert"
          >
            <span class="font-medium">{errMessage}</span>
          </div>
        ) : (
          <>
            <div className="header py-4">
              <h1 className="text-3xl text-main font-extrabold capitalize">
                {itemData.replace("-", " ")}
              </h1>
              <p className="my-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consectetur, ad!
              </p>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {dataProducts?.map((pro) => (
                <div key={pro.id}>
                  <div className="box border-0 hover:border-2 overflow-hidden relative mt-12">
                    <div className="image">
                      <img src={pro?.images[0]} alt={pro?.title} />
                    </div>
                    <div className="info p-4">
                      <div className="product-name">{pro?.title}</div>
                      <div className="stars text-yellow-500 my-2">
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star-half"></i>
                      </div>
                      <span className="main price font-bold">
                        $ {pro?.price}
                      </span>
                    </div>
                    <div className="icon absolute top-1/2 -translate-1/2 flex items-center flex-col gap-4">
                      <i className="fa-solid fa-cart-arrow-down cart fa-lg"></i>
                      <i className="fa-solid fa-heart heart fa-lg"></i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )} */}
        <div className="header py-4">
          <h1 className="text-3xl text-main font-extrabold capitalize">
            {itemData.replace("-", " ")}
          </h1>
          <p className="my-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Consectetur, ad!
          </p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {dataProducts?.map((pro, index) => (
            <div key={pro.id}>
              <div className="box border-0 hover:border-2 overflow-hidden relative mt-12">
                <Link to={`/productDetails/${pro?.id}/${pro?.category}`}>
                  <div className="image">
                    <img src={pro?.images[0]} alt={pro?.title} />
                  </div>
                  <div className="info p-4">
                    <div className="product-name">{pro?.title}</div>
                    <div className="stars text-yellow-500 my-2">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star-half"></i>
                    </div>
                    <span className="main price font-bold">$ {pro?.price}</span>
                  </div>
                </Link>
                <div className="icon absolute top-1/2 -translate-1/2 flex items-center flex-col gap-4">
                  <i
                    onClick={() => addItemToCart(pro)}
                    className={`fa-solid fa-cart-arrow-down cart fa-lg ${
                      cartData.some((el) => el.id === pro?.id)
                        ? "itemAdded"
                        : ""
                    }`}
                  ></i>
                  <i
                    onClick={() => addItemToWishlist(pro)}
                    className={`fa-solid fa-heart heart fa-lg ${
                      wishlistData.some((el) => el.id === pro?.id)
                        ? "itemAdded"
                        : ""
                    }`}
                  ></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
//  ${cartData.some((el) => el.id === pro?.id) ? "pro" : ""}
