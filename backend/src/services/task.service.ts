import httpStatus from 'http-status';
import { Task } from '../models/task.model';
import ApiError from '../utils/ApiError';

export class TaskService {
  static async updateTaskStatus(taskId: string, status: string) {
    const task = await Task.findOneAndUpdate(
      { _id: taskId },
      { status },
      { new: true }
    );
    if (!task) {
      throw new ApiError(httpStatus.NOT_FOUND, 'Task not found');
    }
    return task;
  }
}
