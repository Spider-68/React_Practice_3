import { useState } from "react";
import "./App.css";
import CountButton from "./components/CountButton";
import DivCount from "./components/DivCount";
import MultiplyCount from "./components/MultiplyCount";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <CountButton />
      <hr />
      <DivCount />
      <hr />
      <MultiplyCount />
    </>
  );
}

export default App;
