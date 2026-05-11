import './StudentTable.css'

export default function StudentTable({ students, onEdit, onDelete, onRefresh }) {
  return (
    <section className="table-panel">
      <div className="table-header">
        <div>
          <div className="panel-label">02 / RECORDS</div>
          <h2>All Students <span className="badge">{students.length}</span></h2>
        </div>
        <button className="btn-icon" onClick={onRefresh} title="Refresh">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="23 4 23 10 17 10"/>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
          </svg>
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Year</th>
              <th>Section</th>
              <th>Allowance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty-state">
                  <div className="empty-inner">
                    <div className="empty-icon">◎</div>
                    <p>No students yet. Add one!</p>
                  </div>
                </td>
              </tr>
            ) : (
              students.map((s, i) => (
                <tr key={s.id}>
                  <td className="num">{i + 1}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.course}</td>
                  <td>{s.year}</td>
                  <td>{s.section}</td>
                  <td>₱{Number(s.allowance || 0).toLocaleString()}</td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn-edit"   onClick={() => onEdit(s)}>Edit</button>
                      <button className="btn-delete" onClick={() => onDelete(s.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}