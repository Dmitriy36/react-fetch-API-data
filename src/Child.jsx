import { useState, useEffect } from "react";
export function Child() {
  //   const [name, setName] = useState("");
  //   const [age, setAge] = useState(0);
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handler = () => {
      console.log("re-sized.");
    };
    document.addEventListener("resize", () => {
      setWidth(window.innerWidth);
      console.log("inside effect");
    });

    return () => {
      document.removeEventListener("resize", handler);
      console.log("cleanup");
    };
  }, []);
  return (
    <div>
      {/* <input value={name} onChange={(e) => setName(e.target.value)} />
      <br></br>
      <br></br>
      <button onClick={() => setAge((currentAge) => currentAge - 1)}>-</button>
      {age}
      <button onClick={() => setAge((currentAge) => currentAge + 1)}>+</button>
      <br></br>
      <br></br>
      My name is {name} and I am {age} years old. */}
      {width}
    </div>
  );
}
