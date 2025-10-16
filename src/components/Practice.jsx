import React, { useState } from "react";

function Practice() {
  const [number, processNumber] = useState({
    thing: "number",
    count: 0,
  });

  function Process() {
    processNumber((prevValue) => ({
      ...prevValue,
      count: (prevValue.count + 1) * 2,
    }));
  }

  return (
    <>
      <button onClick={Process}>Process Number</button>
      {number.thing}
      {number.count}
    </>
  );
}

export default Practice;
