import React from "react";

import Toast from "../Toast";
import styles from "./ToastShelf.module.css";

function ToastShelf({ toasts, handleCloseToast }) {
  return (
    <ol className={styles.wrapper}>
      {toasts.map(({ id, message, variant }) => {
        return (
          <li className={styles.toastWrapper} key={id}>
            <Toast
              id={id}
              variant={variant}
              message={message}
              handleCloseToast={handleCloseToast}
            />
          </li>
        );
      })}
    </ol>
  );
}

export default ToastShelf;
