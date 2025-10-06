import { COLOR_CHANGED, STATUS_CHANGED } from "./actionsType";
import initialState from "./initialState";

export default function filterReducer(state = initialState, action) {
  switch (action.type) {
    case STATUS_CHANGED:
      return {
        ...state,
        status: action.payload,
      };

    case COLOR_CHANGED: {
      const { color, changeType } = action.payload;
      switch (changeType) {
        case "added":
          return {
            ...state,
            colors: [...state.colors, color],
          };
        case "removed":
          return state.colors.filter((c) => c.changeType !== changeType);

        default:
          return state;
      }
    }

    default:
      return state;
  }
}
