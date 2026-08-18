import { useSelector } from "react-redux"

export default function Todo(){
    const todo=useSelector((state)=>state.todoSlicer.todos)

    return(
        <>
        <h1>@Todo </h1>
        </>
    )

}
