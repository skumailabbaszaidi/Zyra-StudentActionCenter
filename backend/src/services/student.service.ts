import httpStatus from 'http-status';
import { Student, IStudentModel } from '../models/student.model';
import { Task } from '../models/task.model';
import { Message } from '../models/message.model';
import ApiError from '../utils/ApiError';

export class StudentService {
  static async queryStudents(filter: Record<string, any>, options: any) {
    const students = await (Student as unknown as IStudentModel).paginate(filter, options);
    return students;
  }

  static async getActionCenterData(studentId: string) {
    const student = await Student.findOne({ _id: studentId });
    if (!student) {
      throw new ApiError(httpStatus.NOT_FOUND, 'Student not found');
    }

    const tasks = await Task.find({ studentId }).sort({ dueDate: 1 });
    const messages = await Message.find({ studentId }).sort({ receivedAt: -1 });
    const unreadMessagesCount = await Message.countDocuments({ studentId, read: false });

    return {
      student,
      tasks,
      messages,
      unreadMessagesCount,
    };
  }
}
