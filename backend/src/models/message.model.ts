import mongoose, { Schema, Document, Model } from 'mongoose';
import toJSON from './plugins/toJSON.plugin';
import paginate from './plugins/paginate.plugin';

export interface IMessage extends Document {
  _id: string;
  studentId: string;
  from: string;
  subject: string;
  preview: string;
  read: boolean;
  receivedAt: Date;
}

export interface IMessageModel extends Model<IMessage> {
  paginate(filter: Record<string, any>, options: any): Promise<any>;
}

const MessageSchema: Schema = new Schema({
  _id: { type: String, required: true },
  studentId: { type: String, required: true },
  from: { type: String, required: true },
  subject: { type: String, required: true },
  preview: { type: String, required: true },
  read: { type: Boolean, default: false },
  receivedAt: { type: Date, required: true },
}, { timestamps: true, _id: false });

// Apply plugins
MessageSchema.plugin(toJSON);
MessageSchema.plugin(paginate);

export const Message = mongoose.model<IMessage, IMessageModel>('Message', MessageSchema);
