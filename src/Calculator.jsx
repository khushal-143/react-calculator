import React, { useState, useEffect, useRef } from "react";
import { evaluate } from "mathjs";

const Calculator = () => {
  const [input, setInput] = useState("");
  const inputRef = useRef(null);

  // auto-scroll right when text updates
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.scrollLeft = inputRef.current.scrollWidth;
    }
  }, [input]);

  const handleClick = (value) => {
    if (value === "=") {
      try {
        setInput(evaluate(input).toString());
      } catch {
        setInput("Error");
      }
    } else if (value === "AC") {
      setInput("");
    } else if (value === "DEL") {
      setInput(input.slice(0, -1));
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    ["AC", "DEL", "%", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["00", "0", ".", "="],
  ];

  return (
    <div className="calculator">
      <input
        ref={inputRef}
        type="text"
        placeholder="0"
        value={input}
        onChange={(e) => setInput(e.target.value)} // ✅ allow manual typing
      />
      <div className="grid">
        {buttons.flat().map((btn) => (
          <button
            key={btn}
            className={
              btn === "="
                ? "equalBtn"
                : ["+", "-", "*", "/", "%", "AC", "DEL"].includes(btn)
                ? "operator"
                : ""
            }
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
