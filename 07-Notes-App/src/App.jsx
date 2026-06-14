import React, { useRef, useState } from "react";

const App = () => {
  const inp1 = useRef();
  const inp2 = useRef();

  const [heading, setHeading] = useState("");
  const [note, setNote] = useState("");

  const formhandle = (e) => {
    e.preventDefault();
    setHeading(inp1.current.value);
    setNote(inp2.current.value);

    inp1.current.value = "";
    inp2.current.value = "";
  };

  return (
    <div className="flex">
      <form className="flex flex-col gap-3 h-80 w-1/3 p-10 border-2">
        <h1>Notes App</h1>

        <input
          ref={inp1}
          className="py-4 px-2 border-2 rounded"
          type="text"
          placeholder="Enter Heading..."
        />

        <input
          ref={inp2}
          className="py-8 px-2 border-2 rounded"
          type="text"
          placeholder="Enter note..."
        />

        <button
          onClick={formhandle}
          className="bg-blue-500 text-white py-2 px-4 rounded cursor-pointer hover:bg-blue-600 transition duration-300"
        >
          Add Notes
        </button>
      </form>

      <div className="flex h-80 flex-col gap-5 mx-4 border-2 p-10">
        <label>Heading</label>

        <p>{heading}</p>

        <label>Desc...</label>

        <p>{note}</p>
      </div>
    </div>
  );
};

export default App;
