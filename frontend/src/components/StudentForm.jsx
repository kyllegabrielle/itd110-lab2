import { useState, useEffect } from 'react'
import './StudentForm.css'

const empty = { name:'', email:'', course:'', allowance:'', year:'', section:'' }

export default function StudentForm({ onSubmit, editStudent, onCancel }) {
  const [form, setForm] = useState(empty)

  useEffect(() => {
    setForm(editStudent || empty)
  }, [editStudent])

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    onSubmit(form)
    if (!editStudent) setForm(empty)
  }

  return (
    <section className="panel">
      <div className="panel-label">01 / {editStudent ? 'EDIT' : 'ADD'} RECORD</div>
      <h2>{editStudent ? 'Edit Student' : 'New Student'}</h2>

      <form onSubmit={submit}>
        <div className="field">
          <label>Full Name</label>
          <input name="name" value={form.name} onChange={handle} placeholder="e.g. Juan Dela Cruz" required />
        </div>
        <div className="field">
          <label>Email Address</label>
          <input name="email" type="email" value={form.email} onChange={handle} placeholder="e.g. juan@email.com" required />
        </div>
        <div className="field">
          <label>Course</label>
          <input name="course" value={form.course} onChange={handle} placeholder="e.g. BSIT" required />
        </div>
        <div className="field">
          <label>Year Level</label>
          <input name="year" value={form.year} onChange={handle} placeholder="e.g. 3" required />
        </div>
        <div className="field">
          <label>Section</label>
          <input name="section" value={form.section} onChange={handle} placeholder="e.g. IT3D" required />
        </div>
        <div className="field">
          <label>Allowance (₱)</label>
          <input name="allowance" type="number" value={form.allowance} onChange={handle} placeholder="e.g. 500" min="0" />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            <span>{editStudent ? 'Update Student' : 'Add Student'}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          {editStudent && (
            <button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button>
          )}
        </div>
      </form>
    </section>
  )
}