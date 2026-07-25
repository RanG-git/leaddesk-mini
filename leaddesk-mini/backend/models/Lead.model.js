import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    budget: {
      type: String,
      required: [true, 'Budget range is required'],
      enum: {
        values: ['<$1k', '$1k-$5k', '$5k-$10k', '$10k+'],
        message: '{VALUE} is not a supported budget range',
      },
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Closed'],
      default: 'New',
    },
  },
  { timestamps: true }
);

leadSchema.index({ name: 'text', email: 'text' });
leadSchema.index({ status: 1, createdAt: -1 });

export const Lead = mongoose.model('Lead', leadSchema);
