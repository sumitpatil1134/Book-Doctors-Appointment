import { appointments, doctors } from '../data/mockData.js'

function withDoctor(appointment) {
  return {
    ...appointment,
    doctor: doctors.find((doctor) => doctor.id === appointment.doctorId) || null,
  }
}

export function getAppointments(req, res) {
  const { patientId } = req.query

  const results = patientId
    ? appointments.filter((appointment) => appointment.patientId === patientId)
    : appointments

  const data = results.map(withDoctor)

  res.status(200).json({
    success: true,
    count: data.length,
    data,
  })
}

export function createAppointment(req, res) {
  const {
    doctorId,
    patientId,
    patientName,
    date,
    time,
    status,
    paymentMethod,
    paymentStatus,
    confirmationCode,
    notes,
  } = req.body

  if (!doctorId || !patientId || !patientName || !date || !time) {
    return res.status(400).json({
      success: false,
      message: 'doctorId, patientId, patientName, date, and time are required',
    })
  }

  const doctor = doctors.find((item) => item.id === doctorId)

  if (!doctor) {
    return res.status(404).json({
      success: false,
      message: 'Doctor not found',
    })
  }

  const appointment = {
    id: `appt-${appointments.length + 1}`,
    doctorId,
    patientId,
    patientName,
    date,
    time,
    status: status || 'Confirmed',
    paymentMethod: paymentMethod || 'Pay at clinic',
    paymentStatus: paymentStatus || 'Not required',
    confirmationCode: confirmationCode || `APT-${doctorId.toUpperCase()}-${date.slice(5).replace('-', '')}`,
    notes: notes || 'Appointment booked successfully.',
  }

  appointments.push(appointment)

  return res.status(201).json({
    success: true,
    message: 'Appointment booked successfully',
    data: withDoctor(appointment),
  })
}

export function updateAppointment(req, res) {
  const appointment = appointments.find((item) => item.id === req.params.appointmentId)

  if (!appointment) {
    return res.status(404).json({
      success: false,
      message: 'Appointment not found',
    })
  }

  const allowedFields = [
    'date',
    'time',
    'status',
    'paymentMethod',
    'paymentStatus',
    'confirmationCode',
    'notes',
  ]

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      appointment[field] = req.body[field]
    }
  }

  return res.status(200).json({
    success: true,
    message: 'Appointment updated successfully',
    data: withDoctor(appointment),
  })
}

export function deleteAppointment(req, res) {
  const appointmentIndex = appointments.findIndex((item) => item.id === req.params.appointmentId)

  if (appointmentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Appointment not found',
    })
  }

  const [deletedAppointment] = appointments.splice(appointmentIndex, 1)

  return res.status(200).json({
    success: true,
    message: 'Appointment deleted successfully',
    data: withDoctor(deletedAppointment),
  })
}
