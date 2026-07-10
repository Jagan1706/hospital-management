import { useState } from 'react'
import { useData } from '../context/DataContext'
import Modal from '../components/Modal'

const emptyForm = { name: '', specialization: '', phone: '', available: true }

export default function Doctors() {
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useData()
  const [query, setQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const filtered = doctors.filter(d =>
    d.name.toLowerCase().includes(query.toLowerCase()) ||
    d.specialization.toLowerCase().includes(query.toLowerCase())
  )

  function openAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  function openEdit(d) {
    setEditingId(d.id)
    setForm({ name: d.name, specialization: d.specialization, phone: d.phone, available: d.available })
    setModalOpen(true)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.specialization.trim()) return
    if (editingId) updateDoctor(editingId, form)
    else addDoctor(form)
    setModalOpen(false)
  }

  return (
    <div>
      <div className="page-header row">
        <div>
          <h1>Doctors</h1>
          <p className="muted">Manage doctor roster and availability</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ Add doctor</button>
      </div>

      <input
        className="search-input"
        placeholder="Search by name or specialization..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <div className="panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Specialization</th><th>Phone</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="empty-cell">No doctors found.</td></tr>
            )}
            {filtered.map(d => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.name}</td>
                <td>{d.specialization}</td>
                <td>{d.phone}</td>
                <td><span className={'badge ' + (d.available ? 'admitted' : 'discharged')}>{d.available ? 'Available' : 'Unavailable'}</span></td>
                <td className="actions">
                  <button className="link-btn" onClick={() => openEdit(d)}>Edit</button>
                  <button className="link-btn danger" onClick={() => deleteDoctor(d.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <Modal title={editingId ? 'Edit doctor' : 'Add doctor'} onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSubmit} className="form-grid">
            <label className="full">Name
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </label>
            <label>Specialization
              <input value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} required />
            </label>
            <label>Phone
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </label>
            <label className="checkbox-row">
              <input type="checkbox" checked={form.available} onChange={e => setForm({ ...form, available: e.target.checked })} />
              Available for appointments
            </label>
            <div className="form-actions full">
              <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn-primary">{editingId ? 'Save changes' : 'Add doctor'}</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
