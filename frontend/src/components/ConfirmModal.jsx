import { AlertTriangle } from 'lucide-react';
import './ConfirmModal.css';

export default function ConfirmModal({ title, message, confirmLabel = 'Confirm', danger, onConfirm, onCancel }) {
  return (
    <div className="confirm-modal__backdrop" role="dialog" aria-modal="true">
      <div className="confirm-modal__box">
        <div className={`confirm-modal__icon ${danger ? 'confirm-modal__icon--danger' : ''}`}>
          <AlertTriangle size={20} />
        </div>
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="confirm-modal__actions">
          <button className="confirm-modal__cancel" onClick={onCancel}>
            Cancel
          </button>
          <button
            className={`confirm-modal__confirm ${danger ? 'confirm-modal__confirm--danger' : ''}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}