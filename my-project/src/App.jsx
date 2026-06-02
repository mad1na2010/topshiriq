import { useState, useCallback } from "react";
import Counter from "./components/Counter";
import Form from "./components/Form";
import Button from "./components/Button";

export default function App() {
  const [son, setSon] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Button bosildi");
  }, []);

  return (
    <div>
      <h1>Topshiriqlar</h1>

      <Counter />
      <hr />

      <Form />
      <hr />

      <h2>Son: {son}</h2>
      <button onClick={() => setSon(son + 1)}>
        Sonni oshirish
      </button>

      <Button onClick={handleClick} />
    </div>
  );
}