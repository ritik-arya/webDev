import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';


export default function TodoList() {

  let [todos, setTodos] = useState([]);
  let [newTodo, setNewTodo] = useState("")

  let addNewTask = () => {
    setTodos((pretodo) => {
      return [...pretodo, { task: newTodo, id: uuidv4(), isMark: false }]
    })
    setNewTodo("");
  }
  let updateTodovalue = (event) => {
    setNewTodo(event.target.value)
  }
  let deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id != id))

  }
  let toAllUpperCase = () => {
    setTodos((todos) => (todos.map((todo) => {
      return { ...todo, task: todo.task.toUpperCase() }
    })))
  }

  let uppercaseOne = (id) => {
    setTodos((preTodo) => {
      return preTodo.map((todo) => {
        if (todo.id == id) {

          return { ...todo, task: todo.task.toUpperCase() }
        } else {
          return todo;
        }
      })
    })
  }

  let isDoneMark = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, isMark: !todo.isMark } : todo
      )
    );
  }


  return (
    <div>
      <input type="text" value={newTodo} placeholder="Add task in list" onChange={updateTodovalue} />&nbsp;&nbsp;&nbsp;
      <button onClick={addNewTask}>Add</button>
      <br /><br />
      <hr />
      <h3>Your List</h3>
      <ul>
        {todos.map((todo) => (<li key={todo.id}><span style={{
          textDecoration: todo.isMark ? "line-through" : "none",
          cursor: "pointer"
        }}>{todo.task}</span>
          &nbsp;&nbsp;&nbsp;
          <button onClick={() => deleteTodo(todo.id)}>delete</button>
          &nbsp;&nbsp;&nbsp;
          <button onClick={() => uppercaseOne(todo.id)}>UpperCase One</button>
          &nbsp;&nbsp;&nbsp;
          <button onClick={() => isDoneMark(todo.id)}>Done</button>
        </li>))}
        <button onClick={() => toAllUpperCase()}>All Uppercase</button>
      </ul>

    </div>
  );
}