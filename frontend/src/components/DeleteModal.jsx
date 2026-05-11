import './DeleteModal.css'

export default function DeleteModal({ onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-icon">⚠</div>
        <h3>Delete Student?</h3>
        <p>This action cannot be undone.</p>
        <div className="modal-actions">
          <button className="btn-danger" onClick={onConfirm}>Yes, Delete</button>
          <button className="btn-ghost"  onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  )
}