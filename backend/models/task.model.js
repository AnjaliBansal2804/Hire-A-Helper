import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User' 
    },
    title: {
        type: String,
        required: [true, 'Please provide a task title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide a task description']
    },
    location: {
        type: String,
        required: [true, 'Please provide a location']
    },
    start_time: {
        type: Date,
        required: [true, 'Please provide a start time']
    },
    end_time: {
        type: Date 
    },
    status: {
        type: String,
        required: true,
        enum: ['open', 'in-progress', 'completed', 'cancelled'], 
        default: 'open'
    },
    category: {
        type: String, 
        trim: true
    },
    company: {
        type: String,
        trim: true
    },
    companyDescription: {
        type: String,
        trim: true
    },
    mode: {
        type: String,
        trim: true
    },
    additionalDetails: {
        type: String,
        trim: true
    },
    picture: {
        type: String 
    },
    image: {
        type: String
    }
}, {
    timestamps: true
});

const Task = mongoose.model('Task', taskSchema);

export default Task
