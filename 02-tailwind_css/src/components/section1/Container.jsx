import React from "react";
import LeftContent from "./leftContent";
import RightContent from "./RightContent";
const Container = () => {
  return (
    <div className="w-full h-screen bg-blue-400 flex justify-center gap-2">
      <LeftContent />
      <RightContent />
    </div>
  );
};

export default Container;
