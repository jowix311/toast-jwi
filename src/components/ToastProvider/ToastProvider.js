import React from "react";

export const ToastContext = React.createContext();

function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([]);

  const handleAddToast = ({ message, variant }) => {
    setToasts((currentToasts) => {
      return [...currentToasts, { id: crypto.randomUUID(), message, variant }];
    });
  };

  const handleCloseToast = (idToRemove) => {
    setToasts((currentToasts) => {
      return currentToasts.filter((toast) => {
        return toast.id !== idToRemove;
      });
    });
  };

  const clearAllToast = () => {
    setToasts([]);
  };

  return (
    <ToastContext.Provider
      value={{ toasts, handleAddToast, handleCloseToast, clearAllToast }}
    >
      {children}
    </ToastContext.Provider>
  );
}

export default ToastProvider;
