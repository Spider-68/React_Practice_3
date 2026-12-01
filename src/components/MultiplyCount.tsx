import { useState } from "react";

export default function MultiplyCount() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>{count}</div>
      <div style={{ display: "flex" }}>
        <button
          onClick={() => {
            setCount((prev) => prev + 10);
          }}
        >
          +10
        </button>
        <button
          onClick={() => {
            setCount((prev) => prev - 100);
          }}
        >
          -100
        </button>
        <button
          onClick={() => {
            setCount((prev) => prev + 25);
          }}
        >
          +25
        </button>
      </div>
    </>
  );
}
