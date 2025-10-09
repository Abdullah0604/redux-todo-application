import { useDispatch, useSelector } from "react-redux";
import { colorChanged, statusChanged } from "../redux/filters/actions";

function taskStatus(remainingTodos) {
  const taskLeft = remainingTodos.length;
  switch (taskLeft) {
    case 0:
      return "No Task Left";
    case 1:
      return "1 Task Left";

    default:
      return `${taskLeft} Tasks Left`;
  }
}

function Footer() {
  const remainingTask = useSelector((state) => state.todos).filter(
    (todo) => !todo.completed
  );
  const { status, colors } = useSelector((state) => state.filters);
  console.log(status);
  const dispatch = useDispatch();

  const statusChangeHandler = (status) => {
    dispatch(statusChanged(status));
  };

  const handleColorChange = (color) => {
    if (colors.includes(color)) {
      dispatch(colorChanged(color, "removed"));
    } else {
      dispatch(colorChanged(color, "added"));
    }
  };
  return (
    <div className="mt-4 flex justify-between text-xs text-gray-500">
      <p>{taskStatus(remainingTask)}</p>
      <ul className="flex space-x-1 items-center text-xs">
        <li
          onClick={() => statusChangeHandler("all")}
          className={
            status === "all" ? "cursor-pointer font-bold" : "cursor-pointer"
          }
        >
          All
        </li>
        <li>|</li>
        <li
          onClick={() => statusChangeHandler("incomplete")}
          className={
            status === "incomplete"
              ? "cursor-pointer font-bold"
              : "cursor-pointer"
          }
        >
          Incomplete
        </li>
        <li>|</li>
        <li
          onClick={() => statusChangeHandler("complete")}
          className={
            status === "complete"
              ? "cursor-pointer font-bold"
              : "cursor-pointer"
          }
        >
          Complete
        </li>
        <li></li>
        <li></li>
        <li
          className={`h-3 w-3 border-2 border-green-500 md:hover:bg-green-500 rounded-full cursor-pointer ${
            colors.includes("green") && "bg-green-500"
          }`}
          onClick={() => handleColorChange("green")}
        ></li>
        <li
          className={`h-3 w-3 border-2 border-red-500 md:hover:bg-red-500 rounded-full cursor-pointer ${
            colors.includes("red") && "bg-red-500"
          }`}
          onClick={() => handleColorChange("red")}
        ></li>
        <li
          className={`h-3 w-3 border-2 border-yellow-500 md:hover:bg-yellow-500 rounded-full cursor-pointer ${
            colors.includes("yellow") && "bg-yellow-500"
          }`}
          onClick={() => handleColorChange("yellow")}
        ></li>
      </ul>
    </div>
  );
}
export default Footer;
