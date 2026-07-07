import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Product from "./pages/Product";
import Register from "./pages/Register";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

function App() {
  return (
    < div className="container" >
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/product" element={<Product />}></Route>
        <Route path="/productdetail" element={<ProductDetail />}></Route>
        <Route path="/register" element={<Register />}></Route>
      </Routes>
      <Footer />
    </div>
  ); 
}

export default App;
