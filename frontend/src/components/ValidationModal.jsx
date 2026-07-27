import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import './ValidationModal.css';

export default function ValidationModal({ errors, onClose }) {
  const [shake, setShake] = useState(false);

  // Re-trigger the shake animation every time a new error set appears
  // (e.g. user fixes one field, hits submit again, still missing another).
  useEffect(() => {
    if (errors && errors.length > 0) {
      setShake(false);
      const id = requestAnimationFrame(() => setShake(true));
      return () => cancelAnimationFrame(id);
    }
  }, [errors]);

  if (!errors || errors.length === 0) return null;

  return (
    <div className="validation-modal__backdrop" role="dialog" aria-modal="true">
      <div className={`validation-modal__box ${shake ? 'validation-modal__box--shake' : ''}`}>
        <div className="validation-modal__header">
          <div className="validation-modal__icon">
            <AlertTriangle size={20} />
          </div>
          <h3>Can't submit yet</h3>
          <button className="validation-modal__close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <p className="validation-modal__lead">Please fix the following before submitting:</p>

        <ul className="validation-modal__list">
          {errors.map((err) => (
            <li key={err}>{err}</li>
          ))}
        </ul>

        <button className="validation-modal__ok" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}