import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    points: { type: Number, default: 0 },
    roles: {
      type: String,
      default: ['user']
    },
    score: {
      wins: {
        type: Number,
        default: 0
      },
      losses: {
        type: Number,
        default: 0
      }
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: true }
  }
);

const User = model('user', userSchema);

export default User;
