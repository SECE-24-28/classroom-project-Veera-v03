import { useState } from "react";

function Display1(props) {
  const { value } = props;
  const [Name, setName] = useState("Hello");
  console.log("Outside Function", { Name });
  return (
    <>
      <h1>This is Display1 Component</h1>
      <h1>Name is : {Name}</h1>
      <button onClick={() => setName("World")}> Click Here!!!</button>
      <h2>Got Data from App: {value}</h2>
    </>
  );
}
export default Display1;
