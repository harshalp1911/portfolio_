import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  showDemo?: boolean;
  showGithub?: boolean;
  order: number;
  technologies: string[];
  featured: boolean;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  demoUrl: {
    type: String,
    trim: true
  },
  githubUrl: {
    type: String,
    trim: true
  },
  // Not set on projects saved before these existed: those show a button whenever its link is filled
  showDemo: Boolean,
  showGithub: Boolean,
  // 1 shows first; 0 means unnumbered, shown after the numbered ones
  order: {
    type: Number,
    default: 0
  },
  technologies: [{
    type: String,
    trim: true
  }],
  featured: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

ProjectSchema.index({ createdAt: -1 });
ProjectSchema.index({ views: -1 });

export default mongoose.model<IProject>('Project', ProjectSchema);
