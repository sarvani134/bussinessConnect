import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "./slices/counterSlice";
import Todo from "./components/Todo";
import AddForm from "./components/AddForm";
import { deleteTodo } from "./slices/todoSlice";

function App() {
  const count = useSelector((state) => state.counter);
  const todos=useSelector((state)=>state.todoSlicer.todos)
  const dispatch = useDispatch();
  function handleDelete(todo){
    dispatch(deleteTodo(todo))

  }

  return (
    <>
      {/* <h1>{count}</h1>

      <button onClick={() => dispatch(increment())}>
        Increment
      </button>

      <button onClick={() => dispatch(decrement())}>
        Decrement
      </button> */}
      <Todo/>
      <AddForm/>
      {todos.map((todo)=><li key={todo.id}>{todo.task} 
        <button onClick={()=>handleDelete(todo)}>Delete</button>
      </li>)}


    </>
  );
}

export default App;