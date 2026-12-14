import React from "react";
import "./CSS/Footer.css";
import { FaTiktok } from "react-icons/fa";
import { GoArrowRight } from "react-icons/go";
import { MdOutlineEmail } from "react-icons/md";
import { BsTelephone } from "react-icons/bs";

const Footer = () => {
  return (
    <>
      <footer>
        <section className="foot1">
          <article className="footup">
            <div className="up1">
              <img src="//boblogisticsworldwide.com/cdn/shop/files/Boblogostics_6f0b981d-2742-47ad-a242-a0c25d0df5f2.png?v=1787283154&width=600" />
              <p>
                Bob Logistics Worldwide brings your love closer. Send flowers,
                cakes, and heartfelt gifts to the people who matter — anywhere
                in the world. Pay in Naira, know your delivery date before
                checkout, and track every step to their door.
              </p>

              <div className="tik">
                <FaTiktok />
              </div>
            </div>
            <div className="up2">
              <div className="email">
                <h3>Never miss a moment</h3>
                <p>
                  Join our list for gift ideas, new arrivals, and special
                  offers.
                </p>
                <div className="Naver">
                  <input type="search" placeholder="Email" />
                  <div className="sea">
                    <GoArrowRight />
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="footmiddle">
            <div className="midholder">
              <div className="mid1">
                <h3>
                  SHO<h4>P</h4>
                </h3>
                <span>Home</span>
                <span>Catalog</span>
                <span>Track your order</span>
              </div>
              <div className="mid1">
                <h3>
                  INFO
                  <h4>MATION</h4>
                </h3>
                <span>About Us</span>
                <span>Contact</span>
                <span>Private Policy</span>
              </div>
              <div className="mid1">
                <h3>
                  GET
                  <h4>IN TOUCH</h4>
                </h3>
                <span>
                  <p>
                    <MdOutlineEmail />
                  </p>
                  Boblogisticsworldwide@gmail.com
                </span>
                <span>
                  <p>
                    <BsTelephone />
                  </p>
                  +234 808 303 3139
                </span>
                <span></span>
              </div>
            </div>
          </article>

          <article className="footdown">
            <div className="fina">
              <p>© 2026 BOB LOGISTICS WORLDWIDE . All rights reserved.</p>
            </div>
          </article>
        </section>
      </footer>
    </>
  );
};

export default Footer;
