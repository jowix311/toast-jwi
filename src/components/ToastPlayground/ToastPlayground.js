import React from "react";

import Button from "../Button";

import styles from "./ToastPlayground.module.css";

import ToastShelf from "../ToastShelf";

const VARIANT_OPTIONS = ["notice", "warning", "success", "error"];

function ToastPlayground() {
  const defaultVariant = VARIANT_OPTIONS[0];
  const [message, setMessage] = React.useState("");
  const [variant, setVariant] = React.useState(defaultVariant);
  const [toasts, setToasts] = React.useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage("");
    setVariant(defaultVariant);

    setToasts((currentToasts) => {
      return [...currentToasts, { id: crypto.randomUUID(), message, variant }];
    });
  };

  const handleVariantChange = (event) => {
    setVariant(event.target.value);
  };

  const handleCloseToast = (idToRemove) => {
    setToasts((currentToasts) => {
      return currentToasts.filter((toast) => {
        return toast.id !== idToRemove;
      });
    });
  };

  return (
    <div className={styles.wrapper}>
      <header>
        <img alt="Cute toast mascot" src="/toast.png" />
        <h1>Toast Playground</h1>
      </header>

      <ToastShelf toasts={toasts} handleCloseToast={handleCloseToast} />

      <form onSubmit={handleSubmit}>
        <div className={styles.controlsWrapper}>
          <div className={styles.row}>
            <label
              htmlFor="message"
              className={styles.label}
              style={{ alignSelf: "baseline" }}
            >
              Message
            </label>
            <div className={styles.inputWrapper}>
              <textarea
                id="message"
                className={styles.messageInput}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                }}
              />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.label}>Variant</div>
            <div className={`${styles.inputWrapper} ${styles.radioWrapper}`}>
              {VARIANT_OPTIONS.map((label) => {
                return (
                  <label htmlFor={`variant-${label}`} key={label}>
                    <input
                      id={`variant-${label}`}
                      type="radio"
                      name="variant"
                      value={label}
                      checked={variant === label}
                      onChange={(event) => {
                        handleVariantChange(event);
                      }}
                    />
                    {label}
                  </label>
                );
              })}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.label} />
            <div className={`${styles.inputWrapper} ${styles.radioWrapper}`}>
              <Button type="submit">Pop Toast!</Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ToastPlayground;
