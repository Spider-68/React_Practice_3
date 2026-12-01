import { useState } from "react";

export default function DivCount() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>{count}</div>
      <button
        onClick={() => {
          setCount((prev) => prev + 1);
        }}
      >
        +1
      </button>
    </>
  );
}
