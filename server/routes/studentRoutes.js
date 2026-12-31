import { Router } from 'express';
import { createStudent, deleteStudent, getStats, getStudent, getStudents, updateStudent } from '../controllers/studentController.js';

const router = Router();
router.get('/stats', getStats);
router.route('/').get(getStudents).post(createStudent);
router.route('/:id').get(getStudent).put(updateStudent).delete(deleteStudent);
export default router;
