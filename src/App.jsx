import React, { useRef } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Project from "./pages/Project";
import Agent from "./pages/Agent";
import Stairs from "./components/Common/Stairs";
import Navbar from "./components/Navigation/Navbar";
import FullScreenNav from "./components/Navigation/FullScreenNav";


const App = () => {
  

  return (
    <div className="text-white overflow-x-hidden">
     <Navbar />
     <FullScreenNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agence" element={<Agent />} />
        <Route path="/project" element={<Project />} />
      </Routes>
    </div>
  );
};

export default App;
