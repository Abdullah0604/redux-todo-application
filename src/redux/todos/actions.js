import {
  ADD_TODO,
  REMOVE_TODO,
  TOGGLE_TODO,
  SELECT_COLORS,
  ALL_COMPLETE_TODO,
  CLEAR_COMPLETED_TODO,
} from "./actionsType";

// action creators
export const addTodo = (textTodo) => {
  return {
    type: ADD_TODO,
    payload: textTodo,
  };
};

export const removeTodo = (todoID) => {
  return {
    type: REMOVE_TODO,
    payload: todoID,
  };
};

export const toggledTodo = (todoID) => {
  return {
    type: TOGGLE_TODO,
    payload: todoID,
  };
};

export const selectColors = (color, todoID) => {
  return {
    type: SELECT_COLORS,
    payload: {
      color,
      todoID,
    },
  };
};

export const allCompleteTodo = () => {
  return {
    type: ALL_COMPLETE_TODO,
  };
};

export const clearCompletedTodo = () => {
  return {
    type: CLEAR_COMPLETED_TODO,
  };
};
