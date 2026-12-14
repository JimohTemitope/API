import "./CSS/Card2.css";
import { MdDelete } from "react-icons/md";
import { FaHeart } from "react-icons/fa";

const Card2 = (props) => {
  return (
    <>
      <section className="carder">
        <article className="carder1" key={props}>
          <div className="carder2">
            <img src={props.image} className="imp" />
          </div>
          <div className="carder3">
            <button className="buton1">{props.title}</button>
          </div>
          <div className="carder4">
            <button className="buton2">${props.price}</button>
          </div>
        </article>
      </section>
    </>
  );
};

export default Card2;
