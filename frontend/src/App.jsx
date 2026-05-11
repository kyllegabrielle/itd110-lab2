import { useState, useEffect } from 'react'
import axios from 'axios'
import StudentForm from './components/StudentForm'
import StudentTable from './components/StudentTable'
import Toast from './components/Toast'
import DeleteModal from './components/DeleteModal'
import './App.css'

const API = 'http://localhost:3000/api/students'

export default function App() {
  const [students, setStudents]       = useState([])
  const [editStudent, setEditStudent] = useState(null)
  const [toast, setToast]             = useState(null)
  const [deleteId, setDeleteId]       = useState(null)

  useEffect(() => { fetchStudents() }, [])

  const fetchStudents = async () => {
    try {
      const res = await axios.get(API)
      setStudents(res.data)
    } catch {
      showToast('Cannot connect to backend!', 'error')
    }
  }

  const handleSubmit = async (data) => {
    try {
      if (editStudent) {
        await axios.put(`${API}/${editStudent.id}`, data)
        showToast('Student updated successfully!', 'success')
      } else {
        await axios.post(API, data)
        showToast('Student added successfully!', 'success')
      }
      setEditStudent(null)
      fetchStudents()
    } catch (err) {
      showToast(err.response?.data?.message || 'Something went wrong.', 'error')
    }
  }

  const handleDelete = async () => {
    try {
      await axios.delete(`${API}/${deleteId}`)
      showToast('Student deleted.', 'success')
      setDeleteId(null)
      fetchStudents()
    } catch {
      showToast('Failed to delete student.', 'error')
    }
  }

  const showToast = (message, type) => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-dot"></span>
            <span>StudentDB</span>
          </div>
          <div className="header-meta">ITD110 — NoSQL Lab #2 — Redis</div>
        </div>
      </header>

      <main className="main">
        <StudentForm
          onSubmit={handleSubmit}
          editStudent={editStudent}
          onCancel={() => setEditStudent(null)}
        />
        <StudentTable
          students={students}
          onEdit={setEditStudent}
          onDelete={setDeleteId}
          onRefresh={fetchStudents}
        />
      </main>

      {toast && <Toast message={toast.message} type={toast.type} />}
      {deleteId && (
        <DeleteModal
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </>
  )
}