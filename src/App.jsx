import { useState } from "react";
import Display from "./first";

function App() {
  const [Data, setData] = useState();
  const value = "Hello from App Component";
  const name = "Veeravendhan D";
  const age = 24;
  const arr = [1, 2, 3, 4, 5];
  const person = { name: "Veera", age: 20 };

  const receive = (val) => {
    setData(val);
  };

  return (
    <>
      <h1>Welcome</h1>
      <h2>Data from Child: {Data}</h2>
      <h1>---------------------------------------------</h1>
      <Display
        n={name}
        a={age}
        arr={arr}
        person={person}
        receive={receive}
        value={value}
      />
    </>
  );
}

export default App;
