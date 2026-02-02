import React, { useEffect, useState } from "react";
import "./Loader.modules.css";
import { MutatingDots } from "react-loader-spinner";

export default function Loader() {
  const [first, setfirst] = useState();
  useEffect(() => {}, []);

  return (
    <>
      <div className="container mx-auto mb-24 flex items-center justify-center h-[500px]">
        <MutatingDots
          visible={true}
          height="100"
          width="100"
          color="#0090f0"
          secondaryColor="#0090f0"
          radius="12.5"
          ariaLabel="mutating-dots-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div>
    </>
  );
}
