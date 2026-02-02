import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { AnimatePresence } from "framer-motion";

import WishlistContextProvider from "./Context/WishlistContext.jsx";
import CartContextProvider from "./Context/CartContext.jsx";
import {
  createBrowserRouter,
  createHashRouter,
  RouterProvider,
} from "react-router";
import Layout from "./components/Layout/Layout";
import HomePage from "./Pages/HomePage/HomePage.jsx";
import { path } from "framer-motion/client";
import ProductsPage from "./Pages/ProductsPage/ProductsPage.jsx";
import CartPage from "./Pages/CartPage/CartPage.jsx";
import WishlistPage from "./Pages/WishlistPage/WishlistPage.jsx";
import ProductPageDetails from "./Pages/ProductPageDetails/ProductPageDetails.jsx";

const rout = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "productPage", element: <ProductsPage /> },
      { path: "productDetails/:id/:cat", element: <ProductPageDetails /> },
      { path: "cartPage", element: <CartPage /> },
      { path: "wishlistPage", element: <WishlistPage /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AnimatePresence mode="wait">
      <CartContextProvider>
        <WishlistContextProvider>
          <RouterProvider router={rout}>
            <App />
          </RouterProvider>
        </WishlistContextProvider>
      </CartContextProvider>
    </AnimatePresence>
  </StrictMode>,
);
