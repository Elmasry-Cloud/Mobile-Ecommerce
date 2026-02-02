import React, { useContext, useEffect, useState } from "react";
import "./ProductDetails.modules.css";
import { useParams } from "react-router";
import axios from "axios";
import Product from "../Product/Product";
import Slider from "react-slick";
import { div } from "framer-motion/client";
import ProductsSlider from "../ProductsSlider/ProductsSlider";
import Loader from "../Loader/Loader";
import { cartContext } from "../../Context/CartContext";
import toast, { Toaster } from "react-hot-toast";

export default function ProductDetails() {
  const [productData, setProductData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [added, setAdded] = useState(false);

  let { id, cat } = useParams();

  let { cartData, setCartData, addCart, deleteItemCart } =
    useContext(cartContext);
  // console.log(cat);

  function addItemToCart(product) {
    if (added && cartData.some((el) => el.id === product?.id)) {
      // setAdded(false);
      console.log("remove");
      deleteItemCart(product);
    } else {
      console.log("add");
      setAdded(true);

      addCart(product);
      toast.success("Added To Cart!");
    }
    // addCart(product);
  }

  async function getProductDetails() {
    setIsLoading(true);
    let product = await axios
      .get(`https://dummyjson.com/products/${id}`)
      .then(({ data }) => {
        // console.log(data);
        setProductData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false);
      });
  }

  // console.log(productData);
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  useEffect(() => {
    getProductDetails();
  }, [id]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <Toaster position="bottom-right" reverseOrder={false} />
      <div className="container mx-auto mb-24 grid items-center gap-4 lg:grid-cols-5">
        <div className="left flex flex-col items-center lg:col-span-2">
          <div className="big-image">
            <img
              id="big"
              src={productData?.images[0]}
              alt={productData?.title}
            />
          </div>
          <div className="small-image relative mt-8">
            {/* <div className="flex items-center gap-2 w-[100px]">
              {productData?.images.map((image, index) => (
                <img
                  onClick={() =>
                    document.getElementById("big").setAttribute("src", image)
                  }
                  className="cursor-pointer"
                  key={index}
                  src={image}
                  alt={productData?.title}
                />
              ))}
            </div> */}
            <div className="slider-container w-[200px]">
              <Slider {...settings}>
                {productData?.images.map((image, index) => (
                  <img
                    onClick={() =>
                      document.getElementById("big").setAttribute("src", image)
                    }
                    className="cursor-pointer"
                    key={index}
                    src={image}
                    alt={productData?.title}
                  />
                ))}
              </Slider>
            </div>
          </div>
        </div>
        <div className="right mt-16 lg:mt-0 lg:col-span-3">
          <h1 className="text-main text-4xl font-bold">{productData?.title}</h1>
          <div className="stars text-yellow-500 my-6 text-2xl">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star-half"></i>
          </div>
          <h5 className="price text-3xl text-gray-600">
            $ {productData?.price}
          </h5>
          <p className="my-6 text-lg">
            Availability:
            <span className="main font-semibold">
              {" "}
              {productData?.availabilityStatus}
            </span>
          </p>
          <p className="text-lg">
            Brand:{" "}
            <span className="main font-semibold">{productData?.brand}</span>
          </p>
          <h6 className="description my-6 text-lg text-gray-500">
            {productData?.description}
          </h6>
          <span className="main font-semibold text-2xl">
            Hurry Up! Only {productData?.stock} products left in stock.
          </span>
          <button
            onClick={() => addItemToCart(productData)}
            className={`btn mt-6 ${
              cartData.some((el) => el.id === productData?.id) ? "inCart" : ""
            }`}
          >
            {cartData.some((el) => el.id === productData?.id)
              ? "Item in Cart"
              : "Add To Cart"}
          </button>
        </div>
      </div>
      <ProductsSlider itemData={cat} />
    </>
  );
}
