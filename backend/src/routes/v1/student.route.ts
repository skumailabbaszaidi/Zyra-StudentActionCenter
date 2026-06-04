import { Router } from 'express';
import { StudentController } from '../../controllers/student.controller';
import validate from '../../middlewares/validate';
import studentValidation from '../../validations/student.validation';

const router = Router();

router.get('/', validate(studentValidation.getStudents), StudentController.getStudents);
router.get('/:id/action-center', validate(studentValidation.getActionCenter), StudentController.getStudent);

export default router;
