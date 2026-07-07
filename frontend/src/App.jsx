import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:8080/api/employees'

function App() {
  const [employees, setEmployees] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({ id: '', name: '', email: '' })
  const [isEditing, setIsEditing] = useState(false)

  // Sayfa yüklendiğinde veya arama kelimesi değiştiğinde verileri çek
  useEffect(() => {
    // Backend'e yorulmasın diye 500ms gecikmeli (debounce) arama yapıyoruz
    const delayDebounceFn = setTimeout(() => {
      fetchEmployees(searchTerm)
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [searchTerm])

  // Backend'den verileri çeken fonksiyon
  const fetchEmployees = async (search) => {
    try {
      const response = await axios.get(`${API_URL}?search=${search}`)
      setEmployees(response.data)
    } catch (error) {
      console.error('Veriler çekilemedi:', error)
    }
  }

  // Form elemanlarındaki değişiklikleri state'e yazar
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // Kaydetme (Ekleme veya Güncelleme)
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (isEditing) {
        // Edit İşlemi
        await axios.put(`${API_URL}/${formData.id}`, formData)
      } else {
        // Yeni Kayıt
        await axios.post(API_URL, { name: formData.name, email: formData.email })
      }
      setFormData({ id: '', name: '', email: '' })
      setIsEditing(false)
      fetchEmployees(searchTerm) // Listeyi yenile
    } catch (error) {
      console.error('Kaydetme hatası:', error)
    }
  }

  // Düzenle butonuna basıldığında formu doldurur
  const handleEdit = (employee) => {
    setFormData(employee)
    setIsEditing(true)
  }

  // Silme İşlemi
  const handleDelete = async (id) => {
    if (window.confirm('Bu kaydı silmek istediğinize emin misiniz?')) {
      try {
        await axios.delete(`${API_URL}/${id}`)
        fetchEmployees(searchTerm) // Listeyi yenile
      } catch (error) {
        console.error('Silme hatası:', error)
      }
    }
  }

  return (
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        <h2>Personel Yönetimi</h2>

        {/* Arama Alanı (Filtreleme backend'e gidiyor) */}
        <input
            type="text"
            placeholder="İsme göre ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '10px', marginBottom: '20px' }}
        />

        {/* Ekleme/Düzenleme Formu */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input
              type="text"
              name="name"
              placeholder="İsim"
              value={formData.name}
              onChange={handleInputChange}
              required
          />
          <input
              type="email"
              name="email"
              placeholder="E-posta"
              value={formData.email}
              onChange={handleInputChange}
              required
          />
          <button type="submit">{isEditing ? 'Güncelle' : 'Ekle'}</button>
          {isEditing && (
              <button type="button" onClick={() => { setIsEditing(false); setFormData({ id: '', name: '', email: '' }) }}>İptal</button>
          )}
        </form>

        {/* Veri Listesi */}
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
          <tr style={{ borderBottom: '2px solid #ccc' }}>
            <th>İsim</th>
            <th>E-posta</th>
            <th>İşlemler</th>
          </tr>
          </thead>
          <tbody>
          {employees.map((emp) => (
              <tr key={emp.id} style={{ borderBottom: '1px solid #eee' }}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>
                  <button onClick={() => handleEdit(emp)} style={{ marginRight: '5px' }}>Düzenle</button>
                  <button onClick={() => handleDelete(emp.id)} style={{ color: 'red' }}>Sil</button>
                </td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>
  )
}

export default App