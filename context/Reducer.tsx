import { Action, State } from "./types";

const Reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "CONNECT_WALLET":
      return { ...state, connectWallet: { open: action.payload } };
    case "SHOW_TOAST":
      const { type = "error", message = "Something went wrong!!" } =
        action.payload;
      return { ...state, toast: { type, message } };
    default:
      return state;
  }
};

export default Reducer;
