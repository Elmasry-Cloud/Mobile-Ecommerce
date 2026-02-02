import React, { useEffect, useState } from "react";
import "./ScrollToTop.modules.css";
import { useLocation } from "react-router";

export default function ScrollToTop() {
  const [first, setfirst] = useState();

  const { pathname } = useLocation();
  console.log(pathname);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}
