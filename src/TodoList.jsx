import { useState } from "react";
//for arry as a usestate
function TodoList(){
    let [todos, setTodos] = useState(["start todo"]);
    let[newTodo, setNewTodo] = useState ("");

    let addNewTask = ()=>{
        setTodos([...todos, newTodo])
        setNewTodo([""]);
    }
    let updateTodo = (event)=>{
        setNewTodo(event.target.value)
    }
    return(
        <div>
            <h1>TODO-APP</h1>
            <input type="text" placeholder="write a tood task" value={newTodo} onChange={updateTodo}/>
            <button onClick={addNewTask}>add task</button>
            <br />
            <hr />
            <ul>{
                todos.map((todo) => {
                    return<li>{todo}</li>
                })
            }
            </ul>

        </div>
    )
}
export default TodoList;