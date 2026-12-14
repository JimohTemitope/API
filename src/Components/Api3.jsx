import React, { useState, useEffect } from "react";
import Card from "./Card";
import { MdArrowForwardIos } from "react-icons/md";
import { MdArrowBackIos } from "react-icons/md";

import "./CSS/Api3.css";

const Api3 = () => {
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

  const AddImage = () => {
    setNum(state + 1);
  };

  const SubImage = () => {
    if (num > 0) {
      setNum(state - 1);
    } else {
      setNum(0);
    }
  };

  return (
    <>
      <section className="carou">
        <div className="hus">
          <h3>Best Sellers</h3>
          <button className="bod">View all</button>
        </div>

        <article className="carouHolder">
          <button onClick={SubImage} className="btn6">
            <MdArrowBackIos className="q" />
          </button>
          <div className="carouimage">
            {allProduct.map((item) => (
              <Card
                item={item.id}
                image={item.image}
                title={item.title}
                price={item.price}
              />
            ))}
          </div>
          <button onClick={AddImage} className="btn9">
            <MdArrowForwardIos className="q" />
          </button>
        </article>
      </section>
    </>
  );
};

export default Api3;
