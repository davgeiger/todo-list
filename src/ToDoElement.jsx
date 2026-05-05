import Button from "./Button";

export default function ToDoElement({ onClick, text }) {
  return (
    <div className="todo-element">
      <div className="todo-text-wrapper">
        <input
          className="todo-checkbox"
          type="checkbox"
          name="checked"
          id="todo-check"
        />
        <p className="todo-text">{text}</p>
      </div>

      <Button onClick={(e) => onClick(e)} text={"Löschen"} />
    </div>
  );
}
