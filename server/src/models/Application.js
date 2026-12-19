import mongoose from 'mongoose';

export const APPLICATION_STAGES = [
  'received',
  'verification',
  'submitted',
  'appointment',
  'completed',
];

const checklistItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 160 },
    completed: { type: Boolean, default: false },
  },
  { _id: false }
);

const applicationSchema = new mongoose.Schema(
  {
    trackingId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    clientName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    clientPhone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
      index: true,
    },
    clientEmail: {
      type: String,
      lowercase: true,
      trim: true,
      default: '',
      maxlength: 160,
      index: true,
    },
    serviceType: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    currentStage: {
      type: String,
      enum: APPLICATION_STAGES,
      default: 'received',
      index: true,
    },
    notes: {
      type: String,
      trim: true,
      default: 'Application received. Our specialist will review your checklist shortly.',
      maxlength: 1000,
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
      maxlength: 1000,
      select: false,
    },
    checklistStatus: {
      type: [checklistItemSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const Application = mongoose.model('Application', applicationSchema);
