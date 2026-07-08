import { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, UserPlus, Edit2, Trash2, X, Check, Loader2 } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import './App.css'

const API_URL = 'http://localhost:8080/api/students'

function App() {
  const [students, setstudents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')


  const [addFormData, setAddFormData] = useState({ name: '', email: '' })
  const [isAdding, setIsAdding] = useState(false)

  // States for Inline Editing
  const [editingId, setEditingId] = useState(null)
  const [editFormData, setEditFormData] = useState({ name: '', email: '' })

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const delayDebounceFn = setTimeout(() => {
      fetchstudents(searchTerm)
    }, 400)
    return () => clearTimeout(delayDebounceFn)
  }, [searchTerm])

  const fetchstudents = async (search) => {
    try {
      const response = await axios.get(`${API_URL}?search=${search}`)
      setstudents(response.data)
    } catch (error) {
      toast.error('Failed to load students.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddInputChange = (e) => {
    setAddFormData({ ...addFormData, [e.target.name]: e.target.value })
  }

  const handleAddSubmit = async (e) => {
    e.preventDefault()
    setIsAdding(true)
    try {
      await axios.post(API_URL, addFormData)
      toast.success('New student added successfully!')
      setAddFormData({ name: '', email: '' })
      fetchstudents(searchTerm)
    } catch (error) {
      toast.error('Failed to add student.')
    } finally {
      setIsAdding(false)
    }
  }

  const handleEditClick = (student) => {
    setEditingId(student.id)
    setEditFormData({ name: student.name, email: student.email })
  }

  const handleEditCancel = () => {
    setEditingId(null)
  }

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value })
  }

  const handleEditSave = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}`, { id, ...editFormData })
      toast.success('student updated successfully!')
      setEditingId(null)
      fetchstudents(searchTerm)
    } catch (error) {
      toast.error('Failed to update student.')
    }
  }


  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`${API_URL}/${id}`)
        toast.success('student deleted.')
        fetchstudents(searchTerm)
      } catch (error) {
        toast.error('Failed to delete student.')
      }
    }
  }

  return (
      <div className="container">
        <Toaster position="top-right" />

        <header className="header">
          <h1>student Management</h1>
          <p>Add, edit, search, and manage your workforce.</p>
        </header>

        <div className="main-content">

          <section className="form-section">
            <div className="card">
              <h2>Add New student</h2>
              <form onSubmit={handleAddSubmit}>
                <div className="input-group">
                  <label>Full Name</label>
                  <input
                      type="text"
                      name="name"
                      placeholder="e.g. Ayberk Arda"
                      value={addFormData.name}
                      onChange={handleAddInputChange}
                      required
                  />
                </div>
                <div className="input-group">
                  <label>Email Address</label>
                  <input
                      type="email"
                      name="email"
                      placeholder="e.g. ayberk@example.com"
                      value={addFormData.email}
                      onChange={handleAddInputChange}
                      required
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" disabled={isAdding} className="btn-primary">
                    {isAdding ? <Loader2 className="spin" size={18} /> : <UserPlus size={18} />}
                    {isAdding ? 'Adding...' : 'Add student'}
                  </button>
                </div>
              </form>
            </div>
          </section>

          <section className="list-section">
            <div className="search-box">
              <Search className="search-icon" size={20} />
              <input
                  type="text"
                  placeholder="Search by ID, name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="card list-card">
              {isLoading ? (
                  <div className="empty-state">
                    <Loader2 className="spin text-gray" size={32} />
                    <p>Loading data...</p>
                  </div>
              ) : students.length === 0 ? (
                  <div className="empty-state">
                    <p>No students found.</p>
                  </div>
              ) : (
                  <div className="table-responsive">
                    <table>
                      <thead>
                      <tr>
                        <th style={{ width: '50px' }}>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th className="text-right">Actions</th>
                      </tr>
                      </thead>
                      <tbody>
                      {students.map((emp) => (
                          <tr key={emp.id}>
                            <td className="text-gray">#{emp.id}</td>

                            {editingId === emp.id ? (
                                <>
                                  <td>
                                    <input
                                        type="text"
                                        name="name"
                                        value={editFormData.name}
                                        onChange={handleEditChange}
                                        className="inline-input"
                                        autoFocus
                                    />
                                  </td>
                                  <td>
                                    <input
                                        type="email"
                                        name="email"
                                        value={editFormData.email}
                                        onChange={handleEditChange}
                                        className="inline-input"
                                    />
                                  </td>
                                  <td className="actions text-right">
                                    <button onClick={() => handleEditSave(emp.id)} className="icon-btn save" title="Save">
                                      <Check size={18} />
                                    </button>
                                    <button onClick={handleEditCancel} className="icon-btn cancel" title="Cancel">
                                      <X size={18} />
                                    </button>
                                  </td>
                                </>
                            ) : (
                                <>
                                  <td className="fw-500">{emp.name}</td>
                                  <td className="text-gray">{emp.email}</td>
                                  <td className="actions text-right">
                                    <button onClick={() => handleEditClick(emp)} className="icon-btn edit" title="Edit">
                                      <Edit2 size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(emp.id)} className="icon-btn delete" title="Delete">
                                      <Trash2 size={18} />
                                    </button>
                                  </td>
                                </>
                            )}
                          </tr>
                      ))}
                      </tbody>
                    </table>
                  </div>
              )}
            </div>
          </section>
        </div>
      </div>
  )
}

export default App