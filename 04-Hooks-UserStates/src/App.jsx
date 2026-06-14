// import React, { useState } from "react";

// const App = () => {
//   const [num, setnum] = useState(10);

//   function incr() {
//     setnum(num + 1);
//   }

//   function decr() {
//     setnum(num - 1);
//   }
//   return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={incr}>Increase</button>
//       <button onClick={decr}>Decrease</button>
//     </div>
//   );
// };

// export default App;

import React, { useState } from "react";

const App = () => {
  const [Num, setNum] = useState({ user: "Hasnain", age: 22 });

  function cng() {
    setNum({ ...Num, user: "Ali", age: 40 });
  }

  return (
    <div>
      <h1>{Num.user}</h1>
      <h2>{Num.age}</h2>
      <button onClick={cng}>Click here</button>
    </div>
  );
};

export default App;
