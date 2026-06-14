import React, { useState } from "react";

const App = () => {
  const [firstA, setfirstA] = useState(0);
  return (
    <div>
      <h1>{firstA}</h1>
      <button
        onMouseEnter={() => {
          setfirstA(firstA + 1);
        }}
      >
        Increase
      </button>
    </div>
  );
};

export default App;
