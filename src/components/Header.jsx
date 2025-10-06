import tickImage from "../assets/double-tick.png";
import plusImage from "../assets/plus.png";
import notesImage from "../assets/notes.png";
import { useDispatch } from "react-redux";
import { allCompleteTodo, clearCompletedTodo } from "../redux/todos/actions";

function Header() {
  const dispatch = useDispatch();

  const completedTodoHandler = () => {
    dispatch(allCompleteTodo());
  };
  const clearCompletedTodoHandler = () => {
    dispatch(clearCompletedTodo());
  };
  return (
    <div>
      <form className="flex items-center bg-gray-100 px-4 py-4 rounded-md">
        <img src={notesImage} className="w-6 h-6" alt="Add todo" />
        <input
          type="text"
          placeholder="Type your todo"
          className="w-full text-lg px-4 py-1 border-none outline-none bg-gray-100 text-gray-500"
        />
        <button
          type="submit"
          className={`appearance-none w-8 h-8 bg-[url('${plusImage}')] bg-no-repeat bg-contain`}
        ></button>
      </form>

      <ul className="flex justify-between my-4 text-xs text-gray-500">
        <li className="flex space-x-1 cursor-pointer">
          <img className="w-4 h-4" src={tickImage} alt="Complete" />
          <span onClick={completedTodoHandler}>Complete All Tasks</span>
        </li>
        <li onClick={clearCompletedTodoHandler} className="cursor-pointer">
          Clear completed
        </li>
      </ul>
    </div>
  );
}
export default Header;
