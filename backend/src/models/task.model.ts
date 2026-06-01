import mongoose, { Schema, Document, Model } from 'mongoose';
import toJSON from './plugins/toJSON.plugin';
import paginate from './plugins/paginate.plugin';

export interface ITask extends Document {
  _id: string;
  studentId: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITaskModel extends Model<ITask> {
  paginate(filter: Record<string, any>, options: any): Promise<any>;
}

const TaskSchema: Schema = new Schema({
  _id: { type: String, required: true },
  studentId: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ['todo', 'in_progress', 'completed'], default: 'todo' },
  priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
  dueDate: { type: Date, required: true },
}, { timestamps: true, _id: false });

// Apply plugins
TaskSchema.plugin(toJSON);
TaskSchema.plugin(paginate);

export const Task = mongoose.model<ITask, ITaskModel>('Task', TaskSchema);
