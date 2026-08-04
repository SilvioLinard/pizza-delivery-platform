import React from "react";
import { Routes, Route } from "react-router-dom";
import Menu from "../src/cardapio";
import Home from "../src/homePage";
import AboutUs from "./about";
import Description from "./about/description";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/sobre" element={<AboutUs />} />
      <Route path="/description" element={<Description />} />



    </Routes>
  );
};

export default AppRoutes;