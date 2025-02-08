import { createContext, useReducer, FC } from "react";
import Reducer from "./Reducer";
import { Action, State } from "./types";
import AlertToast from "components/AlertToast";

const initialState: State = {
  connectWallet: {
    open: false,
  },
  toast: {
    type: "",
    message: "",
  },
};

export const GlobalContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

export const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(Reducer, initialState);

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
      <AlertToast />
    </GlobalContext.Provider>
  );
};
