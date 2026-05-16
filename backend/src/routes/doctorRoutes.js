import { Router } from 'express'
import {
  getDoctorById,
  getDoctors,
  getSpecialties,
} from '../controllers/doctorController.js'

const router = Router()

router.get('/specialties', getSpecialties)
router.get('/', getDoctors)
router.get('/:doctorId', getDoctorById)

export default router
