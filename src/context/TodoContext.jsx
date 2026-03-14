import { createContext } from "react";
import { Bounce } from "react-toastify";

export const TodoContext = createContext({});
export let settingToast = {
  position: "top-right",
  autoClose: 2000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: false,
  draggable: true,
  progress: undefined,
  theme: "light",
  transition: Bounce,
};
