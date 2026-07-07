import React from "react";
import footer from "../../assets/img/footerlogo.jpg";
import "./footer.css";
import play from "../../assets/img/google_play.jpg";
import apple from "../../assets/img/apple.jpg";

const Footer = () => {
  return (
    <div className="footer-wrapper">
      <img src={footer} alt="" />
      <div className="row footer-inner">
        <div className="col-md-2">
          <ul>
            <li>
              <a href="#">About KFC </a>
            </li>
            <li>
              <a href="#"> KFC Care</a>
            </li>
            <li>
              <a href="#">Careers </a>
            </li>
            <li>
              <a href="#">Our Golden Past </a>
            </li>
            <li>
              <a href="#">Responsible</a>
            </li>
            {/* <li><a href=""></a></li> */}
            <li>
              <a href="#">Disclosure</a>
            </li>
          </ul>
        </div>

        <div className="col-md-2">
          <ul>
            <li>
              <a href="#">Legal</a>
            </li>
            <li>
              <a href="#"> Terms and Conditions</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Disclaimer</a>
            </li>
            <li>
              <a href="#">Caution Notice</a>
            </li>
          </ul>
        </div>

        <div className="col-md-2">
          <ul>
            <li>
              <a href="#">KFC Food </a>
            </li>
            <li>
              <a href="#">Menu </a>
            </li>
            <li>
              <a href="#">Order Lookup </a>
            </li>
            <li>
              <a href="#"> Gift Card</a>
            </li>
            <li>
              <a href="#">Nutrition & Allergen </a>
            </li>
          </ul>
        </div>

        <div className="col-md-2">
          <ul>
            <li>
              <a href="#">Support</a>
            </li>
            <li>
              <a href="#">Get Help</a>
            </li>
            <li>
              <a href="#">Contact Us</a>
            </li>
            <li>
              <a href="#">KFC Feedback</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
          </ul>
        </div>

        <div className="col-md-4">
          <ul>
            <li>
              <a href="#">
                <img src={play} alt="" />{" "}
              </a>
            </li>
            <li>
              <a href="#">
                <img src={apple} alt="" />{" "}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="copywrite">
        <p>
          Copyright © KFC Corporation 2025 All rights reserved build by A2group
        </p>
      </div>
    </div>
  );
};

export default Footer;
