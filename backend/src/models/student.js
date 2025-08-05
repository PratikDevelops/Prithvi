// models/student.js
const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
    subject: { type: String, required: true },
    score: { type: Number, required: true, min: 0, max: 100 }
});

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    subjects: [subjectSchema],
    percentage: Number,
    rating: String
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
