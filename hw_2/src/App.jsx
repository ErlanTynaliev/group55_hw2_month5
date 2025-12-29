import { useState } from "react";
import "./App.css";
import Start from "./components/Start/Start";
import View_counter from "./components/View_counter/View_counter";

function App() {
  const age = 18;
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count + 1 > age) {
      return;
    }
    setCount(count + 1);
  };

  const decrement = () => {
    if (count - 1 < 0) {
      alert("меньше 0 быть не может");
      return;
    }
    setCount(count - 1);
  };
  return (
    <div>
      <View_counter count={count} increment={increment} decrement={decrement} />
      <Start text={count >= age} />
    </div>
  );
}

export default App;
