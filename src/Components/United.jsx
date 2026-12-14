import React, { useEffect, useState } from "react";
import "./CSS/United.css";
import { IoMdCheckmark } from "react-icons/io";
const United = (props) => {
  const [mark, setMark] = useState(true);
  const Marker = () => {
    setMark(!mark);
  };

  useEffect(() => {
    Marker();
  }, []);
  return (
    <>
      <article className="GeneralStates3" onClick={Marker}>
        <div className="procs">
          <img src={props.Image} alt="" />
          <h3>{props.para}</h3>
        </div>
        {mark ? (
          <div className="mark">
            <IoMdCheckmark />
          </div>
        ) : null}
      </article>
    </>
  );
};

export default United;
