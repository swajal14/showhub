import { useState } from "react";
import "./Counter.css";
import Button from "../Button/Button";

function Counter() {
  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount(count + 1);
  }

  return (
    <section className="counter">
      <h2>Button Clicks: {count}</h2>

      <Button
        text="Increase Count"
        variant="primary"
        onClick={increaseCount}
      />
    </section>
  );
}

export default Counter;