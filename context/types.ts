export type State = {
  connectWallet: {
    open: boolean;
  };
  toast: errorTextType;
};

export type errorTextType = {
  type: "success" | "error" | "";
  message: string;
};

export type Action = {
  type: "CONNECT_WALLET" | "SHOW_TOAST";
  payload: any;
};
// | {
//     type: 'TEST'
//     payload: string
//   }
