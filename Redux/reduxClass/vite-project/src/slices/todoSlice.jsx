import { createSlice, nanoid } from "@reduxjs/toolkit";

const todoSlice=createSlice({
    name:"todoSlice",
    initialState:{
        todos:[]
    },
    reducers:{
        addTodo:(state,action)=>{
            let newTodo={isDone:false,task:action.payload,id:nanoid()}

            state.todos.push(newTodo)

        },
        deleteTodo:(state,action)=>{
            state.todos=state.todos.filter((todo)=>todo.id!==action.payload.id)

        },
        markDone:(state,action)=>{
            state.todos=state.todos.map((todo)=>{
                if(todo.id===action.payload.id){
                    todo.isDone=true
                }
            })
            

        }
    }
})
export const  {addTodo,deleteTodo,markDone}=todoSlice.actions
export default todoSlice.reducer
