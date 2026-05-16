import { createContext, useEffect, useMemo, useState } from 'react'
import api from '../lib/api'
import {
  doctors as localDoctors,
  specialityData as localSpecialityData,
} from '../assets/assets_frontend/assets'

export const AppContext = createContext(null)

const USER_STORAGE_KEY = 'doctor-appointment-user'

const doctorImagesById = Object.fromEntries(
  localDoctors.map((doctor) => [doctor._id || doctor.id, doctor.image]),
)

const specialtyImagesByName = Object.fromEntries(
  localSpecialityData.map((specialty) => [specialty.speciality, specialty.image]),
)

const normalizeDoctor = (doctor) => {
  const doctorId = doctor.id || doctor._id
  const specialty = doctor.specialty || doctor.speciality

  return {
    ...doctor,
    id: doctorId,
    _id: doctorId,
    speciality: specialty,
    specialty,
    image: doctor.image || doctorImagesById[doctorId],
  }
}

const normalizeSpecialty = (specialty) => {
  const name = specialty.name || specialty.speciality

  return {
    ...specialty,
    id: specialty.id || name,
    name,
    speciality: name,
    image: specialty.image || specialtyImagesByName[name],
  }
}

const normalizeAppointment = (appointment, doctors) => {
  const normalizedDoctor = appointment.doctor
    ? normalizeDoctor(appointment.doctor)
    : doctors.find((doctor) => doctor._id === appointment.doctorId || doctor.id === appointment.doctorId) ||
      null

  return {
    ...appointment,
    bookingStatus: appointment.status || appointment.bookingStatus || 'Confirmed',
    paymentMethod: appointment.paymentMethod || 'Pay at clinic',
    paymentStatus: appointment.paymentStatus || 'Not required',
    confirmationCode: appointment.confirmationCode || `APT-${(appointment.doctorId || 'DOC').toUpperCase()}`,
    notes: appointment.notes || 'Appointment details are ready.',
    doctor: normalizedDoctor,
  }
}

const getStoredUser = () => {
  if (typeof window === 'undefined') {
    return null
  }

  const savedUser = window.localStorage.getItem(USER_STORAGE_KEY)

  if (!savedUser) {
    return null
  }

  try {
    return JSON.parse(savedUser)
  } catch (error) {
    console.error('Unable to parse saved user:', error)
    return null
  }
}

const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser)
  const [doctors, setDoctors] = useState(localDoctors)
  const [specialityData, setSpecialityData] = useState(localSpecialityData)
  const [appointments, setAppointments] = useState([])
  const [isDoctorsLoading, setIsDoctorsLoading] = useState(true)
  const [isAppointmentsLoading, setIsAppointmentsLoading] = useState(false)
  const [authLoading, setAuthLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    const loadInitialData = async () => {
      setIsDoctorsLoading(true)

      try {
        const [doctorsResponse, specialtiesResponse] = await Promise.all([
          api.get('/doctors'),
          api.get('/doctors/specialties'),
        ])

        setDoctors(doctorsResponse.data.data.map(normalizeDoctor))
        setSpecialityData(specialtiesResponse.data.data.map(normalizeSpecialty))
        setApiError('')
      } catch (error) {
        console.error('Failed to load doctors:', error)
        setApiError('Backend is unavailable. Showing local doctor data for now.')
        setDoctors(localDoctors)
        setSpecialityData(localSpecialityData)
      } finally {
        setIsDoctorsLoading(false)
      }
    }

    loadInitialData()
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    if (user) {
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
    } else {
      window.localStorage.removeItem(USER_STORAGE_KEY)
    }
  }, [user])

  useEffect(() => {
    const loadAppointments = async () => {
      if (!user?.id) {
        setAppointments([])
        return
      }

      setIsAppointmentsLoading(true)

      try {
        const response = await api.get('/appointments', {
          params: {
            patientId: user.id,
          },
        })

        setAppointments(response.data.data.map((appointment) => normalizeAppointment(appointment, doctors)))
      } catch (error) {
        console.error('Failed to load appointments:', error)
      } finally {
        setIsAppointmentsLoading(false)
      }
    }

    loadAppointments()
  }, [user, doctors])

  const login = async ({ email, password }) => {
    setAuthLoading(true)

    try {
      const response = await api.post('/auth/login', { email, password })
      setUser(response.data.data)
      return { success: true, data: response.data.data, message: response.data.message }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Unable to sign in right now.',
      }
    } finally {
      setAuthLoading(false)
    }
  }

  const register = async ({ name, email, password, phone }) => {
    setAuthLoading(true)

    try {
      const response = await api.post('/auth/register', { name, email, password, phone })
      setUser(response.data.data)
      return { success: true, data: response.data.data, message: response.data.message }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Unable to create your account right now.',
      }
    } finally {
      setAuthLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setAppointments([])
  }

  const bookAppointment = async ({ doctorId, date, time, paymentMethod }) => {
    if (!user?.id) {
      return { success: false, message: 'Please sign in before booking an appointment.' }
    }

    try {
      const response = await api.post('/appointments', {
        doctorId,
        patientId: user.id,
        patientName: user.name,
        date,
        time,
        status: paymentMethod === 'Online payment' ? 'Awaiting payment' : 'Confirmed',
        paymentMethod,
        paymentStatus: paymentMethod === 'Online payment' ? 'Pending' : 'Not required',
        notes:
          paymentMethod === 'Online payment'
            ? 'Online payment is still pending for this booking.'
            : 'Your booking is confirmed. Please arrive 15 minutes early.',
      })

      const nextAppointment = normalizeAppointment(response.data.data, doctors)
      setAppointments((currentAppointments) => [nextAppointment, ...currentAppointments])

      return { success: true, appointment: nextAppointment, message: response.data.message }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Unable to create appointment right now.',
      }
    }
  }

  const payAppointment = async (appointmentId) => {
    try {
      const response = await api.patch(`/appointments/${appointmentId}`, {
        paymentStatus: 'Paid',
        status: 'Confirmed',
        notes: 'Payment completed successfully. Your slot is fully confirmed.',
      })

      const updatedAppointment = normalizeAppointment(response.data.data, doctors)
      setAppointments((currentAppointments) =>
        currentAppointments.map((appointment) =>
          appointment.id === appointmentId ? updatedAppointment : appointment,
        ),
      )
      return true
    } catch (error) {
      return false
    }
  }

  const rescheduleAppointment = async (appointmentId, { date, time }) => {
    if (!date || !time) {
      return false
    }

    const currentAppointment = appointments.find((appointment) => appointment.id === appointmentId)
    const hasPendingOnlinePayment = currentAppointment?.paymentStatus === 'Pending'

    try {
      const response = await api.patch(`/appointments/${appointmentId}`, {
        date,
        time,
        status: 'Rescheduled',
        notes: hasPendingOnlinePayment
          ? `Appointment moved to ${date} at ${time}. Online payment is still pending for this booking.`
          : `Appointment moved to ${date} at ${time}.`,
      })

      const updatedAppointment = normalizeAppointment(response.data.data, doctors)
      setAppointments((currentAppointments) =>
        currentAppointments.map((appointment) =>
          appointment.id === appointmentId ? updatedAppointment : appointment,
        ),
      )
      return true
    } catch (error) {
      return false
    }
  }

  const scheduleFollowUp = async (appointmentId) => {
    const currentAppointment = appointments.find((appointment) => appointment.id === appointmentId)

    if (!currentAppointment || !user?.id) {
      return { success: false, message: 'Unable to create a follow-up appointment.' }
    }

    const currentDate = new Date(`${currentAppointment.date}T00:00:00`)
    currentDate.setDate(currentDate.getDate() + 14)
    const followUpDate = currentDate.toISOString().split('T')[0]

    try {
      const response = await api.post('/appointments', {
        doctorId: currentAppointment.doctorId,
        patientId: user.id,
        patientName: user.name,
        date: followUpDate,
        time: currentAppointment.time,
        status: 'Follow-up scheduled',
        paymentMethod: currentAppointment.paymentMethod,
        paymentStatus:
          currentAppointment.paymentMethod === 'Online payment' ? 'Pending' : 'Not required',
        confirmationCode: `FUP-${currentAppointment.doctorId.toUpperCase()}-${followUpDate.slice(5).replace('-', '')}`,
        notes: 'Follow-up visit created automatically after your last consultation.',
      })

      const nextAppointment = normalizeAppointment(response.data.data, doctors)
      setAppointments((currentAppointments) => [nextAppointment, ...currentAppointments])

      return { success: true, appointment: nextAppointment }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Unable to schedule a follow-up right now.',
      }
    }
  }

  const cancelAppointment = async (appointmentId) => {
    const currentAppointment = appointments.find((appointment) => appointment.id === appointmentId)

    try {
      const response = await api.patch(`/appointments/${appointmentId}`, {
        status: 'Canceled',
        paymentStatus: currentAppointment?.paymentStatus === 'Paid' ? 'Refund pending' : 'Canceled',
        notes: 'This appointment was canceled. Contact support if you need help with a refund.',
      })

      const updatedAppointment = normalizeAppointment(response.data.data, doctors)
      setAppointments((currentAppointments) =>
        currentAppointments.map((appointment) =>
          appointment.id === appointmentId ? updatedAppointment : appointment,
        ),
      )
      return true
    } catch (error) {
      return false
    }
  }

  const deleteAppointment = async (appointmentId) => {
    try {
      await api.delete(`/appointments/${appointmentId}`)
      setAppointments((currentAppointments) =>
        currentAppointments.filter((appointment) => appointment.id !== appointmentId),
      )
      return true
    } catch (error) {
      return false
    }
  }

  const value = useMemo(
    () => ({
      user,
      doctors,
      specialityData,
      appointments,
      isDoctorsLoading,
      isAppointmentsLoading,
      authLoading,
      apiError,
      login,
      register,
      logout,
      bookAppointment,
      payAppointment,
      rescheduleAppointment,
      scheduleFollowUp,
      cancelAppointment,
      deleteAppointment,
    }),
    [user, doctors, specialityData, appointments, isDoctorsLoading, isAppointmentsLoading, authLoading, apiError],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export default AppContextProvider
