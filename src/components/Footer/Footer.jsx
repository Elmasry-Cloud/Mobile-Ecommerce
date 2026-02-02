import React, { useEffect, useState } from "react";
import "./Footer.modules.css";

export default function Footer() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <div className="container mx-auto p-8 text-center text-white text-3xl bg-blue-400">
      Footer
    </div>
  );
}
