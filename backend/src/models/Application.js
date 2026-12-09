import mongoose from 'mongoose'

const applicationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        company: { type: String, required: true, trim: true },
        position: { type: String, required: true, trim: true },
        status: {
            type: String,
            enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
            default: 'Applied',
        },
        location: { type: String, trim: true },
        salary: { type: String, trim: true },
        jobUrl: { type: String, trim: true },
        notes: { type: String, trim: true },
    },
    { timestamps: true }
);

const Application = mongoose.model('Application', applicationSchema);
export default Application;