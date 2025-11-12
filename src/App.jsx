import React from "react";
import SPCHeader from "./components/SPCHeader";
import Carousel from "./components/Carousel";
import Home from "./pages/Home";
import "./css_folder/styles_home.css";

function App() {
  return (
    <>
      <SPCHeader />
      <Carousel />
      <Home />
    </>
  );
}

export default App;
