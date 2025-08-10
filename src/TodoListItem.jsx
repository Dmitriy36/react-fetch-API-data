export function TodoListItem({ children, isComplete }) {
  return (
    <div>
      <input type="checkbox" checked={isComplete} />
      <label>{children}</label>
    </div>
  );
}
