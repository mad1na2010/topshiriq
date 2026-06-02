import { memo } from "react";

function Button({ onClick }) {
  console.log("Button render bo'ldi");

  return (
    <button onClick={onClick}>
      Tugma
    </button>
  );
}

export default memo(Button);