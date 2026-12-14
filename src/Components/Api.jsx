import React, { useState, useEffect } from "react";
import Card from "./Card";

const Api = () => {
  const [allProduct, setAllProduct] = useState([]);
  const Url = "https://fakestoreapi.com/products";

  const getData = async () => {
    const res = await fetch(Url, {
      method: "Get",
    });
    const Data = await res.json();
    setAllProduct(Data);
  };
  console.log(allProduct);

  useEffect(() => {
    getData();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      {allProduct.map((item) => (
        <Card
          item={item.id}
          image={item.image}
          title={item.title}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default Api;
