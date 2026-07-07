import { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, UserPlus, Edit2, Trash2, X, Loader2 } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import './App.css'

const API_URL = 'http://localhost:8080/api/employees'

function App() {
  const [employees, setEmployees] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({ id: '', name: '', email: '' })
  const [isEditing, setIsEditing] = useState(false)

  // UX: Yükleme durumları
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    const delayDebounceFn = setTimeout(() => {
      fetchEmployees(searchTerm)
    }, 400)
    return () => clearTimeout(delayDebounceFn)
  }, [searchTerm])

  const fetchEmployees = async (search) => {
    try {
      const response = await axios.get(`${API_URL}?search=${search}`)
      setEmployees(response.data)
    } catch (error) {
      toast.error('Çalışanlar yüklenirken bir hata oluştu.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      if (isEditing) {
        await axios.put(`${API_URL}/${formData.id}`, formData)
        toast.success('Çalışan başarıyla güncellendi!')
      } else {
        await axios.post(API_URL, { name: formData.name, email: formData.email })
        toast.success('Yeni çalışan eklendi!')
      }
      resetForm()
      fetchEmployees(searchTerm)
    } catch (error) {
      toast.error('Kaydetme işlemi başarısız oldu.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleEdit = (employee) => {
    setFormData(employee)
    setIsEditing(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (window.confirm('Bu kaydı silmek istediğinize emin misiniz?')) {
      try {
        await axios.delete(`${API_URL}/${id}`)
        toast.success('Kayıt silindi.')
        fetchEmployees(searchTerm)
      } catch (error) {
        toast.error('Silme işlemi başarısız oldu.')
      }
    }
  }

  const resetForm = () => {
    setFormData({ id: '', name: '', email: '' })
    setIsEditing(false)
  }

  return (
      <div className="container">
        <Toaster position="top-right" />

        <header className="header">
          <h1>Personel Yönetimi</h1>
          <p>Çalışanları ekleyin, düzenleyin ve arayın.</p>
        </header>

        <div className="main-content">
          {/* Sol Taraf: Form */}
          <section className="form-section">
            <div className="card">
              <h2>{isEditing ? 'Çalışanı Düzenle' : 'Yeni Çalışan Ekle'}</h2>
              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label>İsim Soyisim</label>
                  <input
                      type="text"
                      name="name"
                      placeholder="Örn: Ayberk Arda"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                  />
                </div>
                <div className="input-group">
                  <label>E-posta Adresi</label>
                  <input
                      type="email"
                      name="email"
                      placeholder="Örn: ayberk@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" disabled={isSaving} className="btn-primary">
                    {isSaving ? <Loader2 className="spin" size={18} /> : (isEditing ? <Edit2 size={18} /> : <UserPlus size={18} />)}
                    {isSaving ? 'Kaydediliyor...' : (isEditing ? 'Güncelle' : 'Ekle')}
                  </button>
                  {isEditing && (
                      <button type="button" onClick={resetForm} className="btn-secondary">
                        <X size={18} /> İptal
                      </button>
                  )}
                </div>
              </form>
            </div>
          </section>

          {/* Sağ Taraf: Liste ve Arama */}
          <section className="list-section">
            <div className="search-box">
              <Search className="search-icon" size={20} />
              <input
                  type="text"
                  placeholder="İsme göre çalışan ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="card list-card">
              {isLoading ? (
                  <div className="empty-state">
                    <Loader2 className="spin text-gray" size={32} />
                    <p>Veriler yükleniyor...</p>
                  </div>
              ) : employees.length === 0 ? (
                  <div className="empty-state">
                    <p>Hiç çalışan bulunamadı.</p>
                  </div>
              ) : (
                  <div className="table-responsive">
                    <table>
                      <thead>
                      <tr>
                        <th>İsim</th>
                        <th>E-posta</th>
                        <th className="text-right">İşlemler</th>
                      </tr>
                      </thead>
                      <tbody>
                      {employees.map((emp) => (
                          <tr key={emp.id}>
                            <td className="fw-500">{emp.name}</td>
                            <td className="text-gray">{emp.email}</td>
                            <td className="actions text-right">
                              <button onClick={() => handleEdit(emp)} className="icon-btn edit" title="Düzenle">
                                <Edit2 size={18} />
                              </button>
                              <button onClick={() => handleDelete(emp.id)} className="icon-btn delete" title="Sil">
                                <Trash2 size={18} />
                              </button>
                            </td>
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