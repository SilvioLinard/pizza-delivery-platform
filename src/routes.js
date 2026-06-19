import React from "react";
import { Routes, Route } from "react-router-dom";
import Menu from "../src/cardapio";
import Home from "../src/homePage";

const AppRoutes = () => {
  return (
    <Routes>
            <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/menu" element={<Menu />} />

    </Routes>
  );
};

export default AppRoutes;