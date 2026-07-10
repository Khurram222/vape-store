import mongoose, { Document, Schema } from 'mongoose';

// TypeScript interface for User
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

// Mongoose Schema
const UserSchema = new Schema<IUser>({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Export model (Check if already exists to avoid overwrite error in Next.js hot reload)
export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);