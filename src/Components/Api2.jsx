import React, { useState, useEffect } from "react";
import Line from "./Line";

const Api2 = () => {
  const [getCategory, setCategory] = useState([]);
  const Url = "https://fakestoreapi.com/products/categories";

  const getData = async () => {
    const res = await fetch(Url, {
      method: "Get",
    });
    const Data = await res.json();
    setCategory(Data);
  };
  console.log(getCategory);

  useEffect(() => {
    getData();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        justifyContent: "center",
        alignContent: "center",
        // backgroundColor: "aliceBlue",
        height: "20vh",
      }}
    >
      {getCategory.map((items) => (
        <Line category={items} />
      ))}
    </div>
  );
};

export default Api2;
