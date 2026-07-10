import { createContext, useContext, useEffect, useState } from 'react'

const DataContext = createContext(null)

const seedPatients = [
  { id: 'P001', name: 'Ravi Kumar', age: 34, gender: 'Male', phone: '9845012345', condition: 'Hypertension', admitted: true },
  { id: 'P002', name: 'Anjali Rao', age: 28, gender: 'Female', phone: '9845067890', condition: 'Fracture - Left Arm', admitted: false },
  { id: 'P003', name: 'Suresh Iyer', age: 52, gender: 'Male', phone: '9845011111', condition: 'Diabetes Type 2', admitted: true },
]

const seedDoctors = [
  { id: 'D001', name: 'Dr. Meera Nair', specialization: 'Cardiology', phone: '9900011111', available: true },
  { id: 'D002', name: 'Dr. Arjun Sethi', specialization: 'Orthopedics', phone: '9900022222', available: true },
  { id: 'D003', name: 'Dr. Kavya Menon', specialization: 'General Medicine', phone: '9900033333', available: false },
]

const seedAppointments = [
  { id: 'A001', patientId: 'P001', doctorId: 'D001', date: '2026-07-10', time: '10:00', status: 'Scheduled' },
  { id: 'A002', patientId: 'P002', doctorId: 'D002', date: '2026-07-09', time: '14:30', status: 'Completed' },
  { id: 'A003', patientId: 'P003', doctorId: 'D003', date: '2026-07-11', time: '09:15', status: 'Cancelled' },
]

function loadOrSeed(key, seed) {
  const raw = localStorage.getItem(key)
  if (raw) {
    try { return JSON.parse(raw) } catch { return seed }
  }
  return seed
}

function nextId(prefix, list) {
  const nums = list.map(i => parseInt(i.id.replace(prefix, ''), 10)).filter(n => !isNaN(n))
  const next = (nums.length ? Math.max(...nums) : 0) + 1
  return prefix + String(next).padStart(3, '0')
}

export function DataProvider({ children }) {
  const [patients, setPatients] = useState(() => loadOrSeed('hms_patients', seedPatients))
  const [doctors, setDoctors] = useState(() => loadOrSeed('hms_doctors', seedDoctors))
  const [appointments, setAppointments] = useState(() => loadOrSeed('hms_appointments', seedAppointments))

  useEffect(() => { localStorage.setItem('hms_patients', JSON.stringify(patients)) }, [patients])
  useEffect(() => { localStorage.setItem('hms_doctors', JSON.stringify(doctors)) }, [doctors])
  useEffect(() => { localStorage.setItem('hms_appointments', JSON.stringify(appointments)) }, [appointments])

  const addPatient = (data) => setPatients(prev => [...prev, { ...data, id: nextId('P', prev) }])
  const updatePatient = (id, data) => setPatients(prev => prev.map(p => p.id === id ? { ...p, ...data } : p))
  const deletePatient = (id) => setPatients(prev => prev.filter(p => p.id !== id))

  const addDoctor = (data) => setDoctors(prev => [...prev, { ...data, id: nextId('D', prev) }])
  const updateDoctor = (id, data) => setDoctors(prev => prev.map(d => d.id === id ? { ...d, ...data } : d))
  const deleteDoctor = (id) => setDoctors(prev => prev.filter(d => d.id !== id))

  const addAppointment = (data) => setAppointments(prev => [...prev, { ...data, id: nextId('A', prev), status: 'Scheduled' }])
  const updateAppointment = (id, data) => setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...data } : a))
  const deleteAppointment = (id) => setAppointments(prev => prev.filter(a => a.id !== id))

  const value = {
    patients, doctors, appointments,
    addPatient, updatePatient, deletePatient,
    addDoctor, updateDoctor, deleteDoctor,
    addAppointment, updateAppointment, deleteAppointment,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
