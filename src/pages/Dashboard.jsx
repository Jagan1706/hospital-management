import { useData } from '../context/DataContext'

export default function Dashboard() {
  const { patients, doctors, appointments } = useData()

  const admitted = patients.filter(p => p.admitted).length
  const availableDoctors = doctors.filter(d => d.available).length
  const todayStr = new Date().toISOString().slice(0, 10)
  const todaysAppointments = appointments.filter(a => a.date === todayStr)
  const scheduled = appointments.filter(a => a.status === 'Scheduled').length

  const findPatient = (id) => patients.find(p => p.id === id)?.name || 'Unknown'
  const findDoctor = (id) => doctors.find(d => d.id === id)?.name || 'Unknown'

  const recent = [...appointments].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5)

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="muted">Overview of patients, doctors and today's schedule</p>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Total patients</span>
          <span className="stat-value">{patients.length}</span>
          <span className="stat-sub">{admitted} currently admitted</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total doctors</span>
          <span className="stat-value">{doctors.length}</span>
          <span className="stat-sub">{availableDoctors} available now</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Appointments today</span>
          <span className="stat-value">{todaysAppointments.length}</span>
          <span className="stat-sub">{scheduled} scheduled overall</span>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2>Recent appointments</h2>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 && (
              <tr><td colSpan={6} className="empty-cell">No appointments yet.</td></tr>
            )}
            {recent.map(a => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{findPatient(a.patientId)}</td>
                <td>{findDoctor(a.doctorId)}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td><span className={'badge ' + a.status.toLowerCase()}>{a.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
