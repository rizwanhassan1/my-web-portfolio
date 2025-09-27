"use client";
import React from "react";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <header className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      {/* Left side - Portfolio Name */}
      <h1 className="text-xl font-bold">My Portfolio</h1>

      {/* Right side - Navbar (imported here) */}
      <Navbar />
    </header>
  );
};

export default Header;
