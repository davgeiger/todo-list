import { useState } from "react";
import { useLocalStorage } from "./storage";

import { v4 as uuid4 } from "uuid";

import Input from "./components/Input";
import ToDoElement from "./components/ToDoElement";

import "./App.css";

function App() {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useLocalStorage("todos", []);

  function handleToggle(id, isSet) {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, checked: isSet };
        } else {
          return todo;
        }
      }),
    );
  }

  function handleDelete(id) {
    setTodos(
      todos.filter((todo) => {
        if (todo.id !== id) {
          return todo;
        }
      }),
    );
  }

  function handleAdd() {
    if (value !== "") {
      const newTodo = { id: uuid4(), text: value, checked: false };
      setTodos((prevTodos) => [...prevTodos, newTodo]);
      setValue("");
    }
  }

  function handleChange(e) {
    setValue(e.target.value);
  }

  const todoList = todos.map((todo) => {
    return (
      <ToDoElement
        key={todo.id}
        id={todo.id}
        checked={todo.checked}
        onClick={handleDelete}
        onToggle={handleToggle}
        text={todo.text}
      />
    );
  });

  return (
    <>
      <Input onClick={handleAdd} onChange={handleChange} value={value} />

      {todoList.length > 0 ? (
        <div className="todo-container">{todoList}</div>
      ) : (
        <p className="no-todos">Keine Todos</p>
      )}
    </>
  );
}

export default App;
