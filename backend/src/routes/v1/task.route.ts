import { Router } from 'express';
import { TaskController } from '../../controllers/task.controller';
import validate from '../../middlewares/validate';
import taskValidation from '../../validations/task.validation';

const router = Router();

router.patch('/:taskId/status', validate(taskValidation.updateTaskStatus), TaskController.updateTaskStatus);

export default router;
