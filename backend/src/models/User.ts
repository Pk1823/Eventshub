import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  skills: string[];
  interests: string[];
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    skills: { type: [String], default: [] },
    interests: { type: [String], default: [] },
    avatar: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', userSchema);
