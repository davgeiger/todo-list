import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Input from "./Input";
import ToDoElement from "./ToDoElement";

const STORAGE_KEY = "todos";
import { useLocalStorage } from "./storage";

function App() {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useLocalStorage("todos", []);

  function handleToggle(e) {
    const text = e.target.closest(".todo-element").querySelector(".todo-text");

    console.log(text);

    text.classList.toggle("strike-through");
  }
  function handleDelete(e) {
    const text = e.target
      .closest(".todo-element")
      .querySelector(".todo-text").innerText;

    const newTodos = todos.filter((todo) => {
      if (todo != text) {
        return todo;
      }
    });

    setTodos((prevTodos) => [...newTodos]);
  }

  function handleAdd() {
    if (value !== "") {
      setTodos((prevTodos) => [...prevTodos, value]);
      setValue("");
    }
  }

  function handleChange(e) {
    setValue(e.target.value);
  }

  const todoList = todos.map((text) => {
    return (
      <ToDoElement onClick={handleDelete} onToggle={handleToggle} text={text} />
    );
  });

  return (
    <>
      <Input onClick={handleAdd} onChange={handleChange} value={value} />

      {todoList.length > 1 ? (
        <div className="todo-container">{todoList}</div>
      ) : (
        <p className="no-todos">Keine Todos</p>
      )}
    </>
  );
}

export default App;
