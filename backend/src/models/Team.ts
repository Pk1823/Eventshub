import mongoose, { Document, Schema, Types } from 'mongoose';

export type TaskStatus = 'todo' | 'in_progress' | 'done';

export interface ITeamMember {
  userId: Types.ObjectId;
  role: string;
  joinedAt: Date;
}

export interface ITeamTask {
  _id?: Types.ObjectId;
  title: string;
  description: string;
  assignedTo?: Types.ObjectId;
  status: TaskStatus;
  dueDate?: Date;
  createdAt: Date;
}

export interface ITeam extends Document {
  eventId: Types.ObjectId;
  name: string;
  members: ITeamMember[];
  tasks: ITeamTask[];
  createdAt: Date;
  updatedAt: Date;
}

const teamMemberSchema = new Schema<ITeamMember>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, default: 'member' },
    joinedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const teamTaskSchema = new Schema<ITeamTask>({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['todo', 'in_progress', 'done'], default: 'todo' },
  dueDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

const teamSchema = new Schema<ITeam>(
  {
    eventId: { type: Schema.Types.ObjectId, ref: 'Event', required: true },
    name: { type: String, required: true, trim: true },
    members: { type: [teamMemberSchema], default: [] },
    tasks: { type: [teamTaskSchema], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model<ITeam>('Team', teamSchema);
