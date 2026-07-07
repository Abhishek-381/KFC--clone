import React from "react";
import logo from "../../assets/img/vector.svg";
import "./header.css";
import Menu from "../Menu";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className="headerWrapper">
        <div className="logo">
          <img src={logo} alt="" />
        </div>
        <div className="Links">
          <Link className="link" to="/Home">Home</Link>
          <Link className="link" to="/product">Product</Link>
          <Link className="link" to="/productdetails">Product Details</Link>
          <Link className="link" to="/register">Register</Link>
          <Link className="link" to="/login">Login</Link>
        </div>
        {/* <div className="menu-link">
          <ul>
            <a href="">
              <li>Menu</li>{" "}
            </a>
            <a href="">
              <li> Deals</li>
            </a>
          </ul>
        </div>
        <div className="menu-link">
          <ul>
            <li>
              <a href="">
                <i class="bi bi-geo-alt"></i>Store Locator
              </a>
            </li>
            <li>
              <a href="">
                <i class="bi bi-person"></i> Signin
              </a>
            </li>
          </ul>
        </div> */}
      </div>
      <Menu />
    </>
  );
};

export default Header;
