import { useEffect, useRef } from "react";
import styles from "./MenuModal.module.css";

export default function MenuModal({ onClose, returnFocusRef }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const imageContainerRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = returnFocusRef.current;
    const scrollY = window.scrollY;
    const bodyStyle = document.body.getAttribute("style");
    const htmlStyle = document.documentElement.getAttribute("style");
    const viewport = window.visualViewport;
    let fittedSize;
    const syncViewport = () => {
      // Keep the close control inside the visible screen during native pinch zoom.
      // Preserve the initially fitted image size while zooming to enlarge its text.
      const zoomed = viewport && viewport.scale > 1;
      const container = imageContainerRef.current;
      if (zoomed) {
        dialog.style.setProperty("--screen-width", `${viewport.width}px`);
        dialog.style.setProperty("--screen-height", `${viewport.height}px`);
      } else {
        dialog.style.removeProperty("--screen-width");
        dialog.style.removeProperty("--screen-height");
      }
      dialog.style.setProperty("--screen-left", `${viewport?.offsetLeft ?? 0}px`);
      dialog.style.setProperty("--screen-top", `${viewport?.offsetTop ?? 0}px`);
      if (zoomed && fittedSize) {
        container.style.width = `${fittedSize.width}px`;
        container.style.height = `${fittedSize.height}px`;
      } else {
        container.style.removeProperty("width");
        container.style.removeProperty("height");
        fittedSize = container.getBoundingClientRect();
      }
    };

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.setProperty("overflow", "hidden", "important");
    document.documentElement.style.setProperty("overflow", "hidden", "important");
    dialog.showModal();
    syncViewport();
    viewport?.addEventListener("resize", syncViewport);
    viewport?.addEventListener("scroll", syncViewport);
    window.addEventListener("resize", syncViewport);
    closeRef.current.focus();

    return () => {
      viewport?.removeEventListener("resize", syncViewport);
      viewport?.removeEventListener("scroll", syncViewport);
      window.removeEventListener("resize", syncViewport);
      dialog.close();
      for (const [element, value] of [
        [document.body, bodyStyle],
        [document.documentElement, htmlStyle],
      ]) {
        if (value === null) element.removeAttribute("style");
        else element.setAttribute("style", value);
      }
      window.scrollTo(0, scrollY);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [returnFocusRef]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-label="Residents Incorporated — Menu"
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        // The close button is the modal's only interactive control.
        if (event.key === "Tab") {
          event.preventDefault();
          closeRef.current.focus();
        }
      }}
    >
      <div className={styles.toolbar}>
        <button ref={closeRef} type="button" onClick={onClose}
          className={styles.close} aria-label="Close menu">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className={styles.scrollArea}>
        <div ref={imageContainerRef} className={styles.imageContainer}>
          <img src="/residents-incorporated/images/thetent/menu.png" alt="Residents Incorporated — Menu" />
        </div>
      </div>
    </dialog>
  );
}
