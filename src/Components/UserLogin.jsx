import React, { useEffect } from "react";
import { useState } from "react";
import "./CSS/UserLogin.css";
import { IoCloseSharp } from "react-icons/io5";
import { IoIosArrowRoundForward } from "react-icons/io";
import { MdCardGiftcard } from "react-icons/md";
import { CgProfile } from "react-icons/cg";

const UserLogin = () => {
  const [cliche, setCliche] = useState(false);
  const holdCliche = () => {
    setCliche(!cliche);
  };

  useEffect(() => {
    holdCliche();
  }, []);

  return (
    <>
      {cliche && (
        <article className="createHolder">
          <article className="signin">
            <p>Sign or create accout</p>

            <div className="closebox">
              <IoCloseSharp onClick={holdCliche} />
            </div>
          </article>

          <article className="Signup">
            <p>Sign in with shop</p>
          </article>

          <article className="or">
            <span></span>
            <p>OR</p>
            <span></span>
          </article>
          <article className="EmailHo">
            <input type="arrow" placeholder="Email" />
            <IoIosArrowRoundForward />
          </article>

          <article className="checkbox">
            <input type="checkbox" />
            <p>Email me with news and offers</p>
          </article>

          <article className="twoBoxes">
            <div className="box11">
              <MdCardGiftcard />
              <p>Orders</p>
            </div>
            <div className="box11">
              <CgProfile />
              <p>Profile</p>
            </div>
          </article>
        </article>
      )}
    </>
  );
};

export default UserLogin;
