import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-around h-17 items-center px-10 py-5">
      <h4 className="bg-black text-white px-5 py-3 rounded-full cursor-pointer">
        Target Audience
      </h4>
      <button className="text-xs font-semibold bg-gray-200 px-5 py-3 rounded-full uppercase cursor-pointer tracking-wider">
        Digital banking platform
      </button>
    </div>
  );
};

export default Navbar;
