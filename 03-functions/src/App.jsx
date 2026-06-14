import React from "react";

const App = () => {
  return (
    <div>
      <div
        onMouseEnter={(val) => {
          console.log("Mouse Moving", val.target.value);
        }}
        className="box"
        style={{ backgroundColor: "red", width: "200px", height: "200px" }}
      ></div>
      <input
        onChange={function values(val) {
          console.log(val.target.value);
        }}
        type="text"
      />
    </div>
  );
};

export default App;
