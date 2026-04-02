import React, { useContext } from "react";
import { AppContent } from "../context/AppContext";
import Navbar from "../component/Navbar";
import Header from "../component/Header";

const Home = () => {
  const { userData } = useContext(AppContent);

  return (
    <>
      <Navbar/>
      <Header/>
    </>
    
  );
};

export default Home;
