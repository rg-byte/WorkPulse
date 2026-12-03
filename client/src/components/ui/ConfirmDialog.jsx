import Modal from "./Modal";
import { btnSecondary, btnDanger } from "./styles";

export default function ConfirmDialog({ title, message, confirmText = "Delete", loading, onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel} maxWidth="max-w-md">
      <p className="text-sm text-slate-600">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onCancel} className={btnSecondary}>Cancel</button>
        <button onClick={onConfirm} disabled={loading} className={btnDanger}>
          {loading ? "Deleting..." : confirmText}
        </button>
      </div>
    </Modal>
  );
}