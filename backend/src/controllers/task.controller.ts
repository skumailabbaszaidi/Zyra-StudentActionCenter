import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import { TaskService } from '../services/task.service';
import ApiError from '../utils/ApiError';

export class TaskController {
  static async updateTaskStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const taskId = req.params.taskId as string;
      const { status } = req.body;

      if (!status) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Status is required');
      }

      const updatedTask = await TaskService.updateTaskStatus(taskId, status);
      res.status(httpStatus.OK).json(updatedTask);
    } catch (error) {
      next(error);
    }
  }
}
