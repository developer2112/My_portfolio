import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true, // 👈 Added Validation
      trim: true,
      minlength: 2,
    },
    tech: {
      type: String,
      required: true, // 👈 Added Validation
      trim: true,
    },
    description: {
      type: String,
      required: true, // 👈 Added Validation
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
