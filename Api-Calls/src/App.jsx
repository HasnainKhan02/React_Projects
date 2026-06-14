import React, { useEffect, useState } from "react";

const App = () => {
  const [Num, setNum] = useState(0);
  useEffect(function () {
    console.log("Use Effect is runnning");
  }, []);
  return (
    <div>
      <h2>{Num}</h2>
      <button
        onClick={() => {
          setNum(Num + 1);
        }}
      >
        INcr
      </button>
    </div>
  );
};

export default App;
