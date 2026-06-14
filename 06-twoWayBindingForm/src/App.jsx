import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("Ali");

  const formHandler = (e) => {
    e.preventDefault();
  };
  return (
    <div>
      <form onSubmit={formHandler}>
        <input
          onChange={(e) => {
            console.log("From Submitted By ", title)
            setTitle(e.target.value);
          }}
          value={title}
          type="text"
          name=""
          id=""
        />
        <button>Click here</button>
      </form>
    </div>
  );
};

export default App;
