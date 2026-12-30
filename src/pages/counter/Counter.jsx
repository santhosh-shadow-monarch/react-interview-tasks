import { useState } from "react";
import "./counter.scss";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleCountIncrease = () => {
    setCount(count + 1);
  };

  const handleCountDecrease = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };
  return (
    <>
      <div className="counterWrapper">
        <div className="counterContainer">
          <div className="result">{count}</div>
          <div className="buttonContainer">
            <button type="button" onClick={handleCountIncrease}>
              +
            </button>
            <button type="button" onClick={handleCountDecrease}>
              -
            </button>
            <button type="button" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Counter;
