import { Alert, Snackbar } from "@mui/material";
import { GlobalContext } from "context/GlobalState";
import { useContext, useEffect } from "react";

const AlertToast = (): JSX.Element => {
  const {
    state: { toast },
    dispatch,
  } = useContext(GlobalContext);

  useEffect(() => {
    if (toast.type) {
      setTimeout(() => {
        dispatch({ type: "SHOW_TOAST", payload: { type: "" } });
      }, 3000);
    }
  }, [toast, dispatch]);

  if (toast.type !== "" && toast.message !== "") {
    return (
      <Snackbar
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        open={(toast.type as any) !== ""}
      >
        <Alert severity={toast.type} sx={{ width: "100%" }}>
          {toast.message}
        </Alert>
      </Snackbar>
    );
  }
  return <></>;
};

export default AlertToast;
