import { Router } from 'express'
import {
  createAppointment,
  deleteAppointment,
  getAppointments,
  updateAppointment,
} from '../controllers/appointmentController.js'

const router = Router()

router.get('/', getAppointments)
router.post('/', createAppointment)
router.patch('/:appointmentId', updateAppointment)
router.delete('/:appointmentId', deleteAppointment)

export default router
