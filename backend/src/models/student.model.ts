import mongoose, { Schema, Document, Model } from 'mongoose';
import toJSON from './plugins/toJSON.plugin';
import paginate from './plugins/paginate.plugin';

export interface IStudent extends Document {
  _id: string;
  name: string;
  email: string;
  grade: number;
  gpa: number;
  counselorId: string;
  enrollmentStatus: string;
}

export interface IStudentModel extends Model<IStudent> {
  paginate(filter: Record<string, any>, options: any): Promise<any>;
}

const StudentSchema: Schema = new Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  grade: { type: Number, required: true },
  gpa: { type: Number, required: true },
  counselorId: { type: String, required: true },
  enrollmentStatus: { type: String, required: true },
}, { timestamps: true, _id: false });

// Apply plugins
StudentSchema.plugin(toJSON);
StudentSchema.plugin(paginate);

export const Student = mongoose.model<IStudent, IStudentModel>('Student', StudentSchema);
