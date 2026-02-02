import React, { useEffect, useState } from "react";
import "./HomePage.modules.css";
import Home from "../../components/Home/Home";
import TranstionPage from "../../components/TranstionPage/TranstionPage";

export default function HomePage() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <TranstionPage>
        <Home />
      </TranstionPage>
    </>
  );
}
