import { Student, IStudentModel } from '../models/student.model';
import { Task } from '../models/task.model';
import { Message } from '../models/message.model';

export class StudentService {
  /**
   * Get paginated list of students
   */
  static async queryStudents(filter: Record<string, any>, options: any) {
    const students = await (Student as unknown as IStudentModel).paginate(filter, options);
    return students;
  }

  /**
   * Get all data for the Action Center
   */
  static async getActionCenterData(studentId: string) {
    const student = await Student.findOne({ _id: studentId });
    if (!student) {
      throw new Error('Student not found');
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
