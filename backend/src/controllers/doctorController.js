import { doctors, specialties } from '../data/mockData.js'

export function getSpecialties(req, res) {
  res.status(200).json({
    success: true,
    count: specialties.length,
    data: specialties,
  })
}

export function getDoctors(req, res) {
  const { specialty, available } = req.query

  let results = [...doctors]

  if (specialty) {
    results = results.filter(
      (doctor) => doctor.specialty.toLowerCase() === specialty.toLowerCase()
    )
  }

  if (available === 'true') {
    results = results.filter((doctor) => doctor.available)
  }

  res.status(200).json({
    success: true,
    count: results.length,
    data: results,
  })
}

export function getDoctorById(req, res) {
  const doctor = doctors.find((item) => item.id === req.params.doctorId)

  if (!doctor) {
    return res.status(404).json({
      success: false,
      message: 'Doctor not found',
    })
  }

  return res.status(200).json({
    success: true,
    data: doctor,
  })
}
