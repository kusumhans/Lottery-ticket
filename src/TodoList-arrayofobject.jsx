// for arry of obect as a usestate for unique key or id.
import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

//for arry as a usestate
function TodoListArray(){
    let [todos, setTodos] = useState([{task: "eat", id: uuidv4(), isDone: false}]);
    let[newTodo, setNewTodo] = useState ("");

    let addNewTask = ()=>{
        setTodos((preTodo) => {
            return[...preTodo, {task:newTodo, id:uuidv4(), isDone: false}]
        })
        setNewTodo([""]);
    }
    let updateTodo = (event)=>{
        setNewTodo(event.target.value)
    }
    let deleteTodo=(id)=>{
        setTodos(
            todos.filter((prevTodos)=> prevTodos.id != id)
    );
    }
    let upperCaseAll = () =>{
        setTodos(
            todos.map((todo)=>{
                return{
                    ...todo, 
                    task: todo.task.toUpperCase()
                }
            })
        )
    }
    let updateOne =(id)=>{
        setTodos(
            todos.map((todo)=>{
        if(todo.id == id){
                return{
                    ...todo, 
                    task: todo.task.toUpperCase()
                }
            }else{
                return todo;
            }
            })
        )
    }
    let markAsRead=(id)=>{
        // console.log("read");
        setTodos(
            todos.map((todo)=>{
        if(todo.id == id){
                return{
                    ...todo, 
                    isDone: true,
                }
            }else{
                return todo;
            }
            })
        )
        
    }
    let markAsReadAll = () =>{
        setTodos(
            todos.map((todo)=>{
                return{
                    ...todo, 
                    isDone: true,
                }
            })
        )
    }
 

    return(
        <div>
            <h1>TODO-APP</h1>
            <input type="text" placeholder="write a tood task" value={newTodo} onChange={updateTodo}/>
            <button onClick={addNewTask} style={{backgroundColor: "#1655c7"}}>add task</button>
            <br />
            <br />
            <hr />
            <ul>{
                todos.map((todo) => {
                    return<li key={todo.id} >
                        <span style={ todo.isDone ? {textDecorationLine : "line-through"} : {}}>
                            {todo.task}</span>
                        &nbsp;&nbsp;  &nbsp;  
                        <button onClick={() => deleteTodo(todo.id)} style={{backgroundColor:"red"}}>delete</button>
                        &nbsp;  
                        <button onClick={() => updateOne(todo.id)} style={{backgroundColor:"blue"}}>update-one</button>
                        &nbsp;  
                        <button onClick={() => markAsRead(todo.id)} style={{backgroundColor:"green"}}>mark as read</button>
                            
                        </li>
                })
            }
            <br />
            {/* it is for update all */}
            <button onClick={upperCaseAll} style={{backgroundColor: "#1e57a1"}}>uppercase all</button>
            &nbsp;   &nbsp; 
            <button onClick={markAsReadAll} style={{backgroundColor: "#009688"}}>mark as read all</button>
            </ul>

        </div>
    )
}
export default TodoListArray;
// for more about filter or map go and read react documentation :- Updating Arrays in State
