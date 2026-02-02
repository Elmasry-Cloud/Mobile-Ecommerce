import React, { useContext, useEffect, useState } from "react";
import "./ProductsSlider.modules.css";
import axios from "axios";
import { Link } from "react-router";
import Slider from "react-slick";
import { cartContext } from "../../Context/CartContext";

export default function ProductsSlider({ itemData }) {
  const [dataProducts, setDataProducts] = useState(null);
  const [error, setError] = useState(false);
  const [errMessage, setErrMessage] = useState(null);

  let { addCart } = useContext(cartContext);

  // console.log(itemData);
  async function getProducts() {
    let data = await axios
      .get(`https://dummyjson.com/products/category/${itemData}`)
      .then(({ data }) => {
        // console.log(data.products);
        setDataProducts(data?.products);
      })
      .catch((err) => {
        setError(true);
        // console.log(err?.message);
        setErrMessage(err?.message);
      });
  }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    slidesToShow: 5,
    slidesToScroll: 2,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <div className="container mx-auto mb-24">
        <div className="header py-4">
          <h1 className="text-3xl text-main font-extrabold capitalize">
            {itemData.replace("-", " ")}
          </h1>
          <p className="my-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Consectetur, ad!
          </p>
        </div>

        <div className="slider-container">
          <Slider {...settings}>
            {dataProducts?.map((pro) => (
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
                      <span className="main price font-bold">
                        $ {pro?.price}
                      </span>
                    </div>
                  </Link>
                  <div className="icon absolute top-1/2 -translate-1/2 flex items-center flex-col gap-4">
                    <i
                      onClick={() => addCart(pro)}
                      className="fa-solid fa-cart-arrow-down cart fa-lg"
                    ></i>
                    <i className="fa-solid fa-heart heart fa-lg"></i>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
        {/* {dataProducts?.map((pro) => (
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
                  <i className="fa-solid fa-cart-arrow-down cart fa-lg"></i>
                  <i className="fa-solid fa-heart heart fa-lg"></i>
                </div>
              </div>
            </div>
          ))} */}
      </div>
    </>
  );
}
