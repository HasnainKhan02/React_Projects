import React from "react";

const App = () => {
  // let user = {
  //   name: "Hasnain",
  //   age: 21,
  //   Edu: "BS",
  // };
  // console.log(user);
  // localStorage.setItem("User", JSON.stringify(user));

  let user = JSON.parse(localStorage.getItem("User"));
  console.log(user);

  return (
    <div>
      <p>{user.name}</p>
      <p>{user.age}</p>
      <p>{user.Edu}</p>
    </div>
  );
};

export default App;
