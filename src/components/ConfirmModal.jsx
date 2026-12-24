import { useEffect, useRef } from "react";
export default function ConfirmModal({ open, title, message, confirmLabel, onConfirm, onCancel }) {
  const ref = useRef(null);
  // The native dialog traps focus and provides the backdrop.
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      onClick={(e) => e.target === ref.current && onCancel()}
    >
      <div className="modal-body">
        <h2 id="modal-title">{title}</h2>
        <p>{message}</p>
        <div className="row form-actions">
          <button type="button" className="btn outline" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
