import { useState } from 'react'
import { useData } from '../context/DataContext'
import Modal from '../components/Modal'

const emptyForm = { patientId: '', doctorId: '', date: '', time: '' }

export default function Appointments() {
  const { patients, doctors, appointments, addAppointment, updateAppointment, deleteAppointment } = useData()
  const [statusFilter, setStatusFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const findPatient = (id) => patients.find(p => p.id === id)?.name || 'Unknown'
  const findDoctor = (id) => doctors.find(d => d.id === id)?.name || 'Unknown'

  const filtered = statusFilter === 'All'
    ? appointments
    : appointments.filter(a => a.status === statusFilter)

  const sorted = [...filtered].sort((a, b) => (a.date < b.date ? 1 : -1))

  function openAdd() {
    setForm(emptyForm)
    setModalOpen(true)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.patientId || !form.doctorId || !form.date || !form.time) return
    addAppointment(form)
    setModalOpen(false)
  }

  function cycleStatus(a) {
    const order = ['Scheduled', 'Completed', 'Cancelled']
    const next = order[(order.indexOf(a.status) + 1) % order.length]
    updateAppointment(a.id, { status: next })
  }

  return (
    <div>
      <div className="page-header row">
        <div>
          <h1>Appointments</h1>
          <p className="muted">Book and track patient-doctor appointments</p>
        </div>
        <button className="btn-primary" onClick={openAdd} disabled={!patients.length || !doctors.length}>+ Book appointment</button>
      </div>

      <div className="filter-row">
        {['All', 'Scheduled', 'Completed', 'Cancelled'].map(s => (
          <button
            key={s}
            className={'chip' + (statusFilter === s ? ' active' : '')}
            onClick={() => setStatusFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr><td colSpan={7} className="empty-cell">No appointments found.</td></tr>
            )}
            {sorted.map(a => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{findPatient(a.patientId)}</td>
                <td>{findDoctor(a.doctorId)}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>
                  <button className={'badge clickable ' + a.status.toLowerCase()} onClick={() => cycleStatus(a)} title="Click to change status">
                    {a.status}
                  </button>
                </td>
                <td className="actions">
                  <button className="link-btn danger" onClick={() => deleteAppointment(a.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <Modal title="Book appointment" onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSubmit} className="form-grid">
            <label className="full">Patient
              <select value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })} required>
                <option value="">Select patient</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </label>
            <label className="full">Doctor
              <select value={form.doctorId} onChange={e => setForm({ ...form, doctorId: e.target.value })} required>
                <option value="">Select doctor</option>
                {doctors.map(d => <option key={d.id} value={d.id}>{d.name} — {d.specialization}</option>)}
              </select>
            </label>
            <label>Date
              <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
            </label>
            <label>Time
              <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} required />
            </label>
            <div className="form-actions full">
              <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn-primary">Book appointment</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
