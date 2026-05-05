import React from "react";

import Toast from "../Toast";
import styles from "./ToastShelf.module.css";
import { ToastContext } from "../ToastProvider";

function ToastShelf() {
  const { toasts, clearAllToast } = React.useContext(ToastContext);

  useCloseAllToast({ clearAllToast });

  return (
    <ol
      className={styles.wrapper}
      role="region"
      aria-live="polite"
      aria-label="Notification"
    >
      {toasts.map(({ id, message, variant }) => {
        return (
          <li className={styles.toastWrapper} key={id}>
            <Toast id={id} variant={variant} message={message} />
          </li>
        );
      })}
    </ol>
  );
}

export default ToastShelf;

function useCloseAllToast({ clearAllToast }) {
  React.useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        clearAllToast();
      }
    };

    window.addEventListener("keydown", handleEscapeKey);

    return () => {
      window.removeEventListener("keydown", handleEscapeKey);
    };
  }, [clearAllToast]);
}
