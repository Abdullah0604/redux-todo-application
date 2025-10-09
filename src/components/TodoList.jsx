import { useSelector } from "react-redux";
import Todo from "./Todo";

function TodoList() {
  const todos = useSelector((state) => state.todos);
  const { status, colors } = useSelector((state) => state.filters);
  return (
    <div className="mt-2 text-gray-700 text-sm max-h-[300px] overflow-y-auto">
      {/* <!-- todo --> */}
      {todos
        .filter((todo) => {
          switch (status) {
            case "incomplete":
              return !todo.completed;
            case "complete":
              return todo.completed;
            default:
              return true;
          }
        })
        .filter((todo) => {
          if (colors.length > 0) {
            return colors.includes(todo?.color);
          }
          return true;
        })
        .map((todo) => (
          <Todo key={todo.id} todo={todo} />
        ))}
    </div>
  );
}
export default TodoList;
