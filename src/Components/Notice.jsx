import React from "react";
import "./CSS/Notice.css";
import { RiSpeakLine } from "react-icons/ri";
import { FaTeamspeak } from "react-icons/fa6";
import { HiHeart } from "react-icons/hi";
import { FaBox } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";

const Notice = () => {
  return (
    <>
      <section className="Notice1">
        <article className="Notice2">
          <div className="Notice3">
            <h1>
              <RiSpeakLine />
            </h1>
            <h3>IMPORTANT NOTICE</h3>
          </div>

          <div className="Notice4">
            <h1>
              <FaTeamspeak />
            </h1>
            <div className="notice">
              <span>Need help placing an order?</span>
              <p>Send us a screenshot of your desired item on Whatsapp</p>
            </div>
          </div>

          <div className="Notice5">
            <h1>
              <FaBox />
            </h1>
            <p>All listed items are currently in stock</p>
          </div>

          <div className="Notice6">
            <h1>
              <FaHeart />
            </h1>
            <p>
              Thank you for choosing us!
              <span>
                <HiHeart className="he" />
              </span>
            </p>
          </div>
        </article>
      </section>
    </>
  );
};

export default Notice;
