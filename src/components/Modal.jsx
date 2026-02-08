import React, { useEffect, useRef } from "react";

/**
 * Modal accesible y reutilizable:
 * - Overlay oscuro
 * - Cierra con ESC
 * - Cierra con click fuera (overlay)
 * - Botón X
 * - Focus trap dentro del modal
 * - Restaura foco al elemento que abrió el modal
 */
export default function Modal({ isOpen, onClose, titleId, children }) {
  const dialogRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // Guardar el elemento que tenía foco antes de abrir
    previouslyFocusedRef.current = document.activeElement;

    // Enfocar el modal
    const dialog = dialogRef.current;
    if (dialog) {
      // Buscar primer elemento focuseable dentro del modal
      const focusables = getFocusableElements(dialog);
      if (focusables.length > 0) focusables[0].focus();
      else dialog.focus();
    }

    // Bloquear scroll del body
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      // Focus trap
      if (e.key === "Tab") {
        const dialogEl = dialogRef.current;
        if (!dialogEl) return;

        const focusables = getFocusableElements(dialogEl);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;

      // Restaurar foco al elemento que abrió el modal
      if (previouslyFocusedRef.current && previouslyFocusedRef.current.focus) {
        previouslyFocusedRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function onOverlayClick(e) {
    // Si el click fue directamente sobre el overlay, cerrar
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onMouseDown={onOverlayClick}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
        tabIndex={-1}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar modal"
          title="Cerrar"
        >
          ×
        </button>

        {children}
      </div>
    </div>
  );
}

/* Utilidad: obtener elementos focuseables dentro del contenedor */
function getFocusableElements(container) {
  const selectors = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "[tabindex]:not([tabindex='-1'])",
  ];
  const nodes = container.querySelectorAll(selectors.join(","));
  return Array.from(nodes).filter((el) => {
    // Evitar focusear elementos invisibles
    const style = window.getComputedStyle(el);
    return style.display !== "none" && style.visibility !== "hidden";
  });
}
