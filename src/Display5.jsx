import { useState } from "react";

function Display5() {
  const [Arr, setArr] = useState([1, 2, 3, 4, 5]);
  const [Num, setNum] = useState(10);

  function addValue() {
    setArr((prev) => [...prev, Num]);
    setNum((x) => x + 1);
  }

  return (
    <>
      <h1>This is Task2 Component</h1>
      {Arr.map((value, index) => (
        <h1 key={index}>{value}</h1>
      ))}
      <button onClick={addValue}>Add Item</button>
    </>
  );
}
export default Display5;
