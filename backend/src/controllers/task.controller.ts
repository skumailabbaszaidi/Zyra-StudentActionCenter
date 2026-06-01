import { Request, Response } from 'express';
import { TaskService } from '../services/task.service';

export class TaskController {
  static async updateTaskStatus(req: Request, res: Response) {
    try {
      const taskId = req.params.taskId as string;
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({ message: 'Status is required' });
      }

      const updatedTask = await TaskService.updateTaskStatus(taskId, status);
      res.status(200).json(updatedTask);
    } catch (error) {
      if (error instanceof Error) {
        res.status(404).json({ message: error.message });
      } else {
        res.status(500).json({ message: 'Internal Server Error' });
      }
    }
  }
}
