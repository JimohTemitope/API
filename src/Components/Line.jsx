import React from "react";
import "./CSS/Line.css";
import { FaBullseye } from "react-icons/fa6";

const Line = (props) => {
  return (
    <>
      <article className="Line1" key={props.items}>
        <FaBullseye />
        {props.category}
      </article>
    </>
  );
};

export default Line;
