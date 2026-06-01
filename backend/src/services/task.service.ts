import { Task } from '../models/task.model';

export class TaskService {
  static async updateTaskStatus(taskId: string, status: string) {
    const task = await Task.findOneAndUpdate(
      { _id: taskId },
      { status },
      { new: true }
    );
    if (!task) {
      throw new Error('Task not found');
    }
    return task;
  }
}
