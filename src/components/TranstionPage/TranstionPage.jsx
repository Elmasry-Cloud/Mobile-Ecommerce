import React, { useEffect, useState } from "react";
import "./TranstionPage.modules.css";
import { motion } from "motion/react";

export default function TranstionPage({ children }) {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, top: 100 }}
        animate={{ opacity: 1, top: 0 }}
        exit={{ opacity: 0, top: -100 }}
        transition={{ duration: 1 }}
      >
        {children}
      </motion.div>
    </>
  );
}
