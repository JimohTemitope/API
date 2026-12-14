import "./CSS/Card.css";
import { MdDelete } from "react-icons/md";
import { FaHeart } from "react-icons/fa";

const Card = (props) => {
  return (
    <>
      <section className="general">
        <article className="general1" key={props.id}>
          <div className="general2">
            <button className="butn2">Same Day</button>
            <button className="butn3">
              <FaHeart />
            </button>
            <img src={props.image} className="imf" />
          </div>
          <div className="general3">
            <button className="butn1">{props.title}</button>
          </div>
          <div className="general4">
            <button className="butn2">${props.price}</button>
            <button className="butn3">
              <MdDelete />
            </button>
          </div>
        </article>
      </section>
    </>
  );
};

export default Card;
