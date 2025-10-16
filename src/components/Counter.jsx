import React, { useState } from 'react';


function Counter() {
  const [arr, setArr] = useState([])
  


function addPlus() {
  setArr(prevArr => [...prevArr, "+" ])
  }

  function addMinus() {
    setArr(prevArr => [...prevArr, "-"])
  }

  function resetArr () {
    setArr([])
  }

  function setToThing () {
    setArr(prevArr => 0)
    // setArr(prevArr => true)
    // setArr(prevArr => 'string')
  }

  return (
    <div>
      <button onClick={addMinus}>-</button>
      <button onClick={resetArr}>Reset</button>
      <button onClick={setToThing}>Set to X</button>
      <button onClick={addPlus}>+</button>
      {arr.toString()}
    </div>
)
  }


  // const [cart, setCart] = useState({
  //   item: "apple",
  //   quantity: 0,
  // })
  // function addApple() {
  //   // 1. Use a callback to get the previous value
  //   setCart(prevCart => ({
  //     // 2. Spread out all the properties of the prev state
  //     ...prevCart,
  //     // 3. Only change the property that you need to change
  //     quantity: prevCart.quantity + 1,
  //   }))
  // }
  // function removeApple() {
  //   setCart(prevCart => ({
  //     ...prevCart,
  //     quantity: prevCart.quantity - 1,
  //   }))
  // }
  // return (
  //   <>
  //     <button onClick={removeApple}>-</button>
  //     {cart.quantity}
  //     {cart.item}
  //     <button onClick={addApple}>+</button>
  //   </>
  // );
// }

export default Counter;
