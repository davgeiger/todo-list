import Button from "./Button";

export default function Input({ onClick, onChange, value }) {
  return (
    <div className="todo-input-container">
      <input
        className="todo-input"
        type="text"
        name="todo-text"
        value={value}
        onChange={onChange}
        placeholder="Enter To-Do..."
      />
      <Button onClick={onClick} text={"Add"} />
    </div>
  );
}
