const Student = require('../models/student');
const { validationResult } = require('express-validator');

// Utility: Calculate percentage and rating
const calculateResults = (subjects) => {
    const totalScore = subjects.reduce((sum, s) => sum + Number(s.score), 0);
    const percentage = totalScore / subjects.length;
    let rating = 'Poor';
    if (percentage >= 90) rating = 'Excellent';
    else if (percentage >= 75) rating = 'Good';
    else if (percentage >= 50) rating = 'Average';
    return { percentage: percentage.toFixed(2), rating };
};

// Get all students
exports.getAllStudents = async (req, res, next) => {
    try {
        const students = await Student.find().sort({ name: 1 });
        res.status(200).json({
            status: 'success',
            data: students
        });
    } catch (error) {
        next(error);
    }
};

// Get a single student
exports.getStudent = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({
                status: 'error',
                message: 'Student not found'
            });
        }
        res.status(200).json({
            status: 'success',
            data: student
        });
    } catch (error) {
        next(error);
    }
};

// Add a new student
exports.addStudent = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                status: 'error',
                errors: errors.array()
            });
        }

        const { name, subjects } = req.body;

        if (!Array.isArray(subjects) || subjects.length === 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Subjects must be a non-empty array'
            });
        }

        const { percentage, rating } = calculateResults(subjects);

        const newStudent = new Student({
            name,
            subjects,
            percentage,
            rating
        });

        const savedStudent = await newStudent.save();
        res.status(201).json({
            status: 'success',
            data: savedStudent
        });
    } catch (error) {
        next(error);
    }
};

// Update a student
exports.updateStudent = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                status: 'error',
                errors: errors.array()
            });
        }

        const updateData = { ...req.body };

        // Recalculate percentage & rating if subjects are updated
        if (updateData.subjects && Array.isArray(updateData.subjects)) {
            const { percentage, rating } = calculateResults(updateData.subjects);
            updateData.percentage = percentage;
            updateData.rating = rating;
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                status: 'error',
                message: 'Student not found'
            });
        }

        res.status(200).json({
            status: 'success',
            data: student
        });
    } catch (error) {
        next(error);
    }
};

// Delete a student
exports.deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                status: 'error',
                message: 'Student not found'
            });
        }

        res.status(200).json({
            status: 'success',
            message: 'Student deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
