import { useState } from "react";
import "./counter.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="container">
      <h1>Counter(23BIT108)</h1>

      <h2>{count}</h2>

      <div>
        <label>Step Size: </label>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
      </div>
<br></br>
      <div>
        <button onClick={() => setCount(count + step)}>Increment</button>
        <button onClick={() => setCount(count - step)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;