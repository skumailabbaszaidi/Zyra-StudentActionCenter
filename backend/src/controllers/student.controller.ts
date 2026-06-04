import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import { StudentService } from '../services/student.service';
import pick from '../utils/pick';

export class StudentController {
  static async getStudents(req: Request, res: Response, next: NextFunction) {
    try {
      const filter = pick(req.query, ['name', 'enrollmentStatus']);
      const options = pick(req.query, ['sortBy', 'limit', 'page']);
      const result = await StudentService.queryStudents(filter, options);
      res.status(httpStatus.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  static async getStudent(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const data = await StudentService.getActionCenterData(id);
      res.status(httpStatus.OK).json(data);
    } catch (error) {
      next(error);
    }
  }
}
