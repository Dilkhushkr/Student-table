interface ConfirmDialogProps {
  studentName: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}

export default function ConfirmDialog({
  studentName,
  onConfirm,
  onCancel,
  loading,
}: ConfirmDialogProps) {
  return (
    <div className="form-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="confirm-modal">
        <div className="confirm-icon">✕</div>
        <h3 className="confirm-title">Delete Student?</h3>
        <p className="confirm-body">
          You're about to permanently delete{' '}
          <strong>{studentName}</strong>. This action cannot be undone.
        </p>
        <div className="confirm-actions">
          <button className="btn-cancel" onClick={onCancel} disabled={loading}>
            Keep Student
          </button>
          <button className="btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? (
              <span className="btn-loading">
                <span className="spinner spinner--light" />
                Deleting…
              </span>
            ) : (
              'Yes, Delete'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
