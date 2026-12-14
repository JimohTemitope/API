import React from "react";
import { useState } from "react";
import Dropdown from "./Dropdown";
import Card2 from "./Card2";
const CategoryDropDown = ({ category, product }) => {
  const [indexHolder, setIndexHolder] = useState(0);
  const changeIndex = (num) => {
    setIndexHolder(num);
  };
  return (
    <>
      <div className="poo">
        <p>All Categories</p>
      </div>
      <div className="cateholder">
        <div className="cateleft">
          {category.map((category, index) => (
            <Dropdown
              category={category}
              index={index}
              indexHolder={indexHolder}
              changeIndex={changeIndex}
            />
          ))}
        </div>
        <div className="cateright">
          <div className="nameholder">
            <h3>{category[indexHolder]}</h3>
            <p>See All</p>
          </div>
          <div className="holdding">
            {product.map((product) => {
              return product.category === category[indexHolder] ? (
                <Card2
                  item={product.id}
                  image={product.image}
                  title={product.title}
                  price={product.price}
                />
              ) : null;
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryDropDown;
