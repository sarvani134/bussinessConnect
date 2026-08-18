import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTodo } from "../slices/todoSlice"

export default  function AddForm(){
    let [task,setTask]=useState("")
    const dispatch=useDispatch()
    const handleSubmit=(evt)=>{
        evt.preventDefault()
      
          dispatch(addTodo(task))
          setTask("")
  }
    return(
        <>
        <form onSubmit={handleSubmit}>
            <input type="text"
             placeholder="enter a task" 
             value={task}
             onChange={(e)=>setTask(e.target.value)}
             />
            <button>Add the task</button>


        </form>
        </>
    )
}