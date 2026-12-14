import React from "react";
import "./CSS/Works.css";
import { TbCurrencyNaira } from "react-icons/tb";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlinePreview } from "react-icons/md";
import { LuMessageCircle } from "react-icons/lu";
import { FaGift } from "react-icons/fa";
import { MdMessage } from "react-icons/md";
import { GrDeliver } from "react-icons/gr";

const Works = () => {
  return (
    <>
      <section className="work1">
        <article className="work2">
          <div className="work3">
            <p>
              <TbCurrencyNaira className="naira" />
              Pay Securely in Naira
            </p>
            <p>
              <CiLocationOn className="naira" />
              Pay Securely in Naira
            </p>
            <p>
              <MdOutlinePreview className="naira" />
              Pay Securely in Naira
            </p>

            <p>
              <LuMessageCircle className="naira" />
              Support on Whatsapp
            </p>
          </div>
          <div className="work4">
            <span className="h3">How it works</span>
            <div className="down">
              <div className="do">
                <div className="gift">
                  <FaGift />
                </div>
                <p>STEP 1</p>
                <span className="po">
                  Choose the gift and destination{" "}
                  <span>Pick a gift and tell us where it is going.</span>
                </span>
              </div>

              <div className="do">
                <div className="gift">
                  <MdMessage />
                </div>
                <p>STEP 2</p>
                <span className="po">
                  Add their address and your note{" "}
                  <span>Write the message they'll read when it arrives.</span>
                </span>
              </div>

              <div className="do">
                <div className="gift">
                  <GrDeliver />
                </div>
                <p>STEP 3</p>
                <span className="po">
                  We deliver and you track every step
                  <span>
                    Follow your gift from our hands to their doorstep.
                  </span>
                </span>
              </div>
            </div>
            <h1 className="h1">
              You'll know the delivery date before you pay.
            </h1>
          </div>
        </article>
      </section>
    </>
  );
};

export default Works;
