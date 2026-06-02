import { useState, useCallback } from "react";

export default function Form() {
  const [ism, setIsm] = useState("");
  const [familiya, setFamiliya] = useState("");

  const toliqIsm = useCallback(() => {
    return `${ism} ${familiya}`;
  }, [ism, familiya]);

  return (
    <div>
      <input
        type="text"
        placeholder="Ism"
        value={ism}
        onChange={(e) => setIsm(e.target.value)}
      />
      <input
        type="text"
        placeholder="Familiya"
        value={familiya}
        onChange={(e) => setFamiliya(e.target.value)}
      />

      <h3>To'liq ism: {toliqIsm()}</h3>
    </div>
  );
}