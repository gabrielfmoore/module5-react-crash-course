import './Todo.css'


function Todo({title, onTodoDeleteInChild}) {
  // function deleteTodo (id) {
  // }

  return (
    <>  
    <div className='todo'>
      <p>{ title }</p>
      <button onClick={onTodoDeleteInChild}>Delete</button>
      {/* <button onClick={() => deleteTodo(1)}>Delete</button> */}
    </div>
    </>
  );
}

export default Todo;
