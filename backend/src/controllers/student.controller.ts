import { Request, Response } from 'express';
import { StudentService } from '../services/student.service';
import pick from '../utils/pick';

export class StudentController {
  /**
   * Endpoint 1: Get all students
   */
  static async getStudents(req: Request, res: Response) {
    try {
      const filter = pick(req.query, ['name', 'enrollmentStatus']);
      const options = pick(req.query, ['sortBy', 'limit', 'page']);
      const result = await StudentService.queryStudents(filter, options);
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  /**
   * Endpoint 2: Get student by ID (Aggregate profile, tasks, and messages)
   */
  static async getStudent(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const data = await StudentService.getActionCenterData(id);
      res.status(200).json(data);
    } catch (error) {
      if (error instanceof Error) {
        res.status(404).json({ message: error.message });
      } else {
        res.status(500).json({ message: 'Internal Server Error' });
      }
    }
  }
}
