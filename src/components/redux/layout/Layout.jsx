import React from "react";
import Navbar from "../../minicomponent/Navbar";
import Landingpage from "../../minicomponent/Landingpage";
import Products from "../../minicomponent/Products";
import Footer from "../../minicomponent/Footer";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div>
        <Navbar />
      </div>
      <main className="flex-1">
        <Landingpage />
        <Products />
      </main>
      <Footer/>
    </div>
  );
};

export default Layout;
