import mongoose, { Document, Schema, Types } from 'mongoose';

export type NotificationType = 'reminder' | 'deadline' | 'update' | 'achievement' | 'team';
export type NotificationPriority = 'low' | 'medium' | 'high';

export interface INotification extends Document {
  userId: Types.ObjectId;
  title: string;
  message: string;
  type: NotificationType;
  priority: NotificationPriority;
  read: boolean;
  eventId?: Types.ObjectId;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['reminder', 'deadline', 'update', 'achievement', 'team'],
      default: 'update',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    read: { type: Boolean, default: false },
    eventId: { type: Schema.Types.ObjectId, ref: 'Event' },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

notificationSchema.index({ userId: 1, read: 1 });

export default mongoose.model<INotification>('Notification', notificationSchema);
