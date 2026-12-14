import React, { useEffect, useState } from "react";
import "./CSS/Carousel.css";
const Carousel = () => {
  const [state, setState] = useState([
    "https://boblogisticsworldwide.com/cdn/shop/files/BOB1.png?v=1787284040&width=1600",
    "https://boblogisticsworldwide.com/cdn/shop/files/BOB_2.png?v=1787284040&width=1600",
    "https://boblogisticsworldwide.com/cdn/shop/files/BOB_3.png?v=1787284040&width=1600",
  ]);

  const [data, setData] = useState(["Shop Now", "Start Shopping", "See Deals"]);

  const [num, setNum] = useState(0);

  const changeImage = () => {
    setInterval(() => {
      setNum(num + 1);
    }, 10000);
  };

  // const clearinterval = () => {
  //   clearinterval(changeImage);
  // };
  // const clearTimeout = () => {
  //   clearTimeout(changeInterval);
  // };

  useEffect(() => {
    const next = setInterval((prev) => {
      setNum(num + 1) % state.length;
      setNum(num + 1) % data.length;
    }, 10000);

    return () => {
      clearInterval(next);
    };
  }, []);

  return (
    <>
      <section className="carousel">
        <article className="carouselHolder">
          <div className="carouselimage">
            <button className="btn1">{data[num]}</button>
            <img src={state[num]} />
          </div>
        </article>
      </section>
    </>
  );
};

export default Carousel;
