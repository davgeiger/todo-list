import { useState } from "react";
import Button from "./Button";

export default function Input({ onClick, onChange, value }) {
  return (
    <div className="todo-input-container">
      <input
        className="todo-input"
        type="text"
        name="todo-text"
        id="todo-text"
        value={value}
        onChange={(e) => onChange(e)}
      />
      <Button onClick={onClick} text={"Add"} />
    </div>
  );
}
