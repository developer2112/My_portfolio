import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: String,
    tech: String,
    description: String,
  },
  { timestamps: true }
);

export default mongoose.model('portfolio', projectSchema);
