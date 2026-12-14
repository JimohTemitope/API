import "./CSS/Dropdown.css";

const Dropdown = ({ category, index, indexHolder, changeIndex }) => {
  return (
    <>
      <article
        className={`Drop ${index === indexHolder ? "active" : null}`}
        key={index}
        onMouseEnter={() => changeIndex(index)}
      >
        <div className="upDrop"></div>
        <div className="downDrop">{category}</div>
      </article>
    </>
  );
};

export default Dropdown;
