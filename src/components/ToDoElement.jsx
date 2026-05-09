import Button from "./Button";

export default function ToDoElement({ id, checked, text, onClick, onToggle }) {
  return (
    <div id={id} className="todo-element">
      <div className="text-wrapper">
        <label className={checked ? "todo-text strike-through" : "todo-text"}>
          <input
            type="checkbox"
            name="checked"
            checked={checked}
            onChange={(e) => onToggle(id, e.target.checked)}
          />
          {text}
        </label>
      </div>

      <Button onClick={() => onClick(id)} text={"Löschen"} />
    </div>
  );
}
