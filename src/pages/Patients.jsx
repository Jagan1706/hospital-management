import { useState } from 'react'
import { useData } from '../context/DataContext'
import Modal from '../components/Modal'

const emptyForm = { name: '', age: '', gender: 'Male', phone: '', condition: '', admitted: false }

export default function Patients() {
  const { patients, addPatient, updatePatient, deletePatient } = useData()
  const [query, setQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.id.toLowerCase().includes(query.toLowerCase()) ||
    p.condition.toLowerCase().includes(query.toLowerCase())
  )

  function openAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  function openEdit(p) {
    setEditingId(p.id)
    setForm({ name: p.name, age: p.age, gender: p.gender, phone: p.phone, condition: p.condition, admitted: p.admitted })
    setModalOpen(true)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.age) return
    const payload = { ...form, age: Number(form.age) }
    if (editingId) updatePatient(editingId, payload)
    else addPatient(payload)
    setModalOpen(false)
  }

  return (
    <div>
      <div className="page-header row">
        <div>
          <h1>Patients</h1>
          <p className="muted">Manage patient records and admission status</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ Add patient</button>
      </div>

      <input
        className="search-input"
        placeholder="Search by name, ID, or condition..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <div className="panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Age</th><th>Gender</th><th>Phone</th><th>Condition</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={8} className="empty-cell">No patients found.</td></tr>
            )}
            {filtered.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.phone}</td>
                <td>{p.condition}</td>
                <td><span className={'badge ' + (p.admitted ? 'admitted' : 'discharged')}>{p.admitted ? 'Admitted' : 'Discharged'}</span></td>
                <td className="actions">
                  <button className="link-btn" onClick={() => openEdit(p)}>Edit</button>
                  <button className="link-btn danger" onClick={() => deletePatient(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <Modal title={editingId ? 'Edit patient' : 'Add patient'} onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSubmit} className="form-grid">
            <label>Name
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </label>
            <label>Age
              <input type="number" min="0" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} required />
            </label>
            <label>Gender
              <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </label>
            <label>Phone
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </label>
            <label className="full">Condition
              <input value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })} />
            </label>
            <label className="checkbox-row">
              <input type="checkbox" checked={form.admitted} onChange={e => setForm({ ...form, admitted: e.target.checked })} />
              Currently admitted
            </label>
            <div className="form-actions full">
              <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn-primary">{editingId ? 'Save changes' : 'Add patient'}</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
