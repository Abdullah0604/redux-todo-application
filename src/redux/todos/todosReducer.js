import { initialState } from "./initialState";
import {
  ADD_TODO,
  REMOVE_TODO,
  SELECT_COLORS,
  TOGGLE_TODO,
  ALL_COMPLETE_TODO,
  CLEAR_COMPLETED_TODO,
} from "./actionsType";

const nextTodoID = (todos) => {
  return todos.reduce((maxID, todo) => Math.max(maxID, todo.id), -1) + 1;
};
export default function todosReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TODO:
      return [
        ...state,
        {
          id: nextTodoID(state),
          text: action.payload,
        },
      ];

    case TOGGLE_TODO:
      return state.map((todo) => {
        if (todo.id !== action.payload) {
          return todo;
        }
        return {
          ...todo,
          completed: !todo.completed,
        };
      });

    case REMOVE_TODO:
      return state.filter((todo) => todo.id !== action.payload);

    case SELECT_COLORS: {
      const { color, todoID } = action.payload;
      return state.map((todo) => {
        if (todo.id !== todoID) {
          return todo;
        }
        return {
          ...todo,
          color: color,
        };
      });
    }
    case ALL_COMPLETE_TODO:
      return state.map((todo) => {
        return {
          ...todo,
          completed: true,
        };
      });

    case CLEAR_COMPLETED_TODO:
      return state.filter((todo) => !todo.completed);
    default:
      return state;
  }
}
