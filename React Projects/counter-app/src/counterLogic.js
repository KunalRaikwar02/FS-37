import { useState } from "react";

const useCounter = () => {
  const [count, setCount] = useState(0);
  const [previousCount, setPreviousCount] = useState(null);

  let Increment = () => {
    setPreviousCount(count);
    setCount((prev) => prev + 1);
  };

  let Decrement = () => {
    setPreviousCount(count);
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  let Reset = () => {
    setPreviousCount(count);
    setCount(0);
  };

  let IncrementBy = (value) => {
    setPreviousCount(count);
    setCount((prev) => prev + value);
  };

  let Undo = () => {
    if (previousCount !== null) {
      setCount(previousCount);
      setPreviousCount(null);
    }
  };

  return {
    count,
    Increment,
    Decrement,
    Reset,
    IncrementBy,
    Undo,
    previousCount
  };
};

export default useCounter;