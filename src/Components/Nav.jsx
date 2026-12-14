import React, { useState, useEffect } from "react";
import "./CSS/Nav.css";
import { CiMenuBurger } from "react-icons/ci";
import { TfiSearch } from "react-icons/tfi";
import usa from "../assets/usa.png";
import { IoIosArrowDown } from "react-icons/io";
import { IoPersonOutline } from "react-icons/io5";
import { IoBagOutline } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import CategoryDropDown from "./CategoryDropDown";
import UserLogin from "./UserLogin";
import States from "./States";

const Nav = (flag) => {
  const [toggle, setToggle] = useState(false);
  const [user, setUser] = useState(false);
  const [arrowdrop, setArrowDrop] = useState(false);
  const [changeState, setChangeState] = useState([]);

  const countries = [
    {
      flag: usa,
      name: "United States",
    },

    {
      flag: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtNjfrBte4UgydH9bEk_12uBf8w2Eys7zwWp1-q-Qp&s",
      name: "United Kingdom",
    },

    {
      flag: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy2dexwE2vB0_sh0S5ntixMtaLuD8C3zRek0fmx2Ua5Q&s",
      name: "Canada",
    },

    {
      flag: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPeqd9bpg0Z7OllOZliyjO6E0CtU_FyUmRJ3egevD46g&s=10",
      name: "Germany",
    },

    {
      flag: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPYAAAB7CAMAAABw4o38AAAACVBMVEUAh1H///8AejUs+bjuAAAAn0lEQVR4nO3PQREAIAzAMJh/0ZjYHX2kCppztpu73qxP7oeNjY2NjY2NHQ8bGxsbGxsbOx42NjY2NjY2djxsbGxsbGxs7HjY2NjY2NjY2PGwsbGxsbGxseNhY2NjY2NjY8fDxsbGxsbGxo6HjY2NjY2NjR0PGxsbGxsbGzseNjY2NjY2NnY8bGxsbGxsbOx42NjY2NjY2NjxsLGxsb+xH+KOKVPe6//MAAAAAElFTkSuQmCC ",
      name: "Within Nigeria",
    },

    {
      flag: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT048Mf1zvlq6BsNqFJ25ymN4aD2__FJ1m8wkNceMCo3Q&s=10",
      name: "Send Anywhere",
    },
  ];

  const HeldState = () => {
    setChangeState(countries)
  }

  const arrowHolder = () => {
    setArrowDrop(!arrowdrop);
  };

  const Users = () => {
    setUser(!user);
  };

  const categories = () => {
    setToggle(!toggle);
  };

  const [fetchCategory, setGetCategory] = useState([]);
  const [product, setProduct] = useState([]);

  const url1 = "https://fakestoreapi.com/products";
  const url2 = "https://fakestoreapi.com/products/categories";

  const Geturl1 = async () => {
    const rest = await fetch(url1, {
      method: "GET",
    });

    const res = await rest.json();
    setProduct(res);
  };

  const Geturl2 = async () => {
    const respond = await fetch(url2, {
      method: "GET",
    });

    const reste = await respond.json();
    setGetCategory(reste);
  };

  useEffect(() => {
    Geturl1();
    Geturl2();
    HeldState();
  }, []);

  return (
    <>
      <section className="Nav1">
        <article className="Nav2">
          <div className="Navleft">
            {toggle ? (
              <IoClose onClick={categories} className="icon" />
            ) : (
              <CiMenuBurger onClick={categories} className="icon" />
            )}
          </div>
          <div className="Navright">
            <img src="//boblogisticsworldwide.com/cdn/shop/files/Boblogostics_6f0b981d-2742-47ad-a242-a0c25d0df5f2.png?v=1787283154&width=600" />
          </div>
          <div className="Navmiddle">
            <input type="search" placeholder="Search" />
            <div className="search">
              <TfiSearch />
            </div>
          </div>
          
          <div className="Navrow" 
          onClick = {() => arrowHolder(HeldState)}
          // onClick = {() => HeldState(changeState) }
          >  
              <button className="but">
              <img src={changeState.flag} />
              <p>Sending to:</p>
              <span>{changeState.name}</span>
              <p className="po">
                <IoIosArrowDown />
              </p>
            </button>
              
            
            
          </div>

          <div className="NavCo">
            <span>
              <IoPersonOutline onClick={Users} />
            </span>

            <p>
              <IoBagOutline />
            </p>
          </div>
        </article>
        {toggle && (
          <section className="showCategories">
            <CategoryDropDown category={fetchCategory} product={product} />
          </section>
        )}

        {user && (
          <section className="showLogin">
            <UserLogin />
          </section>
        )}

        { arrowdrop && (
          <section className="StatesHolder">
            <States flag={changeState} />
          </section>
        )}
      </section>
    </>
  );
};

export default Nav;
