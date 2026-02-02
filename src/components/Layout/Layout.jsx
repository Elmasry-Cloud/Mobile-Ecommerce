import React, { useEffect, useState } from "react";
import "./Layout.modules.css";
import { Outlet } from "react-router";
import TopNavBar from "../TopNavBar/TopNavBar";
import BottomNavBar from "../BottomNavBar/BottomNavBar";
import Footer from "../Footer/Footer";

export default function Layout() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <div>
      <header className="fixed w-full z-50">
        <TopNavBar />
        <BottomNavBar />
      </header>
      <div className="container mx-auto px-16 min-h-screen pt-50">
        <Outlet />
      </div>
      <footer className="container mx-auto">
        <Footer />
      </footer>
    </div>
  );
}
