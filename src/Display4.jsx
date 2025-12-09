import { useState } from "react";

const Display4 = () => {
  const [Student, setStudent] = useState({
    Name: "Veera",
    Gender: "Male",
    Contact: 1234567890,
  });

  function updateName() {
    setStudent((prevState) => {
      console.log("Previous State:", prevState);
      return { ...prevState, Name: "Vendhan", Contact: 9876543210 };
    });
  }

  return (
    <>
      <h1>Display4 Component</h1>
      <h1>Name: {Student.Name}</h1>
      <h1>Gender: {Student.Gender}</h1>
      <h1>Contact: {Student.Contact}</h1>
      <button onClick={updateName}>Update Name</button>
    </>
  );
};
export default Display4;
