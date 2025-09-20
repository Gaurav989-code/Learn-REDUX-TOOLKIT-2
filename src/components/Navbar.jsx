import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  const item = useSelector((state) => state.cart);

  return (
    <div className="navbar  px-4 sm:px-[5vw] md:px-[7vw] lg:px-[12vw] bg-gray-100 shadow-md ">
      <nav className="flex items-center justify-between py-5 px-5">
        <span className="text-3xl font-bold">
          Redux-<span className="text-red-500">Store</span>
        </span>
        <div className="flex gap-5 items-center text-xl">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <span className="cartCount">CartItems: {item.length}</span>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
