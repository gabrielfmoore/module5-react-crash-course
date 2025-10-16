import "./App.css";
import Todo from "./components/Todo.jsx";
import Title from "./components/Title.jsx";
import Modal from "./components/Modal.jsx";
import Counter from "./components/Counter.jsx";
import Practice from "./components/Practice.jsx"
import React, { useState, useEffect } from 'react';

function App() {
  const [showModal, setShowModal] = useState(false) 

  function onTodoDelete() {
    setShowModal(true)
  }

  function cancelDelete() {
    setShowModal(false)
  }

  function confirmDelete() {
    setShowModal(false)
  }

  // const [counterNumber, changeNumber] = useState(0)
  // return <Practice/>
  // return <Counter/>

  useEffect(() => {
    console.log('ONLY on mount')
  }, [])

  useEffect(() => {
    console.log(`on mount AND on ${showModal} change`)
  }, [showModal])

  useEffect(() => {
    console.log('EVERY render') //probably will never use
  })

  return (
    <div>
      <Title />
      <div>
        <input type="text" onChange={(event) => {
          // console.log(event.target.value)
        }}/>
        <button onClick={() => setShowModal(true)}>Add todo</button>
      </div>
      <div className="todo__wrapper">
        <Todo onTodoDeleteInChild={onTodoDelete}
        title="Finish Frontend Simplified"
        />
        <Todo onTodoDeleteInChild={onTodoDelete}
        title="Finish interview section" 
        />
        <Todo onTodoDeleteInChild={onTodoDelete}
        title="Land a 100k job" 
        />
      </div>
      {showModal && <Modal question="Are you sure?" onCancelDelete={cancelDelete} onConfirmDelete={confirmDelete}/>}
    </div>
  );
}

export default App;
