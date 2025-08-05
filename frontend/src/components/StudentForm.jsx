import React, { useState } from 'react';
import { toast } from 'react-toastify';

const getRating = (percentage) => {
    if (percentage >= 90) return 'Excellent';
    if (percentage >= 75) return 'Good';
    if (percentage >= 50) return 'Average';
    return 'Poor';
};

const StudentForm = ({ onSubmit, initialData = null }) => {
    const [name, setName] = useState(initialData?.name || '');
    const [subjects, setSubjects] = useState(
        initialData?.subjects || [{ subject: '', score: '' }]
    );
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubjectChange = (index, field, value) => {
        const updatedSubjects = [...subjects];
        updatedSubjects[index][field] = field === 'score' ? Number(value) : value;
        setSubjects(updatedSubjects);
    };

    const addSubject = () => {
        setSubjects([...subjects, { subject: '', score: '' }]);
    };

    const removeSubject = (index) => {
        const updatedSubjects = [...subjects];
        updatedSubjects.splice(index, 1);
        setSubjects(updatedSubjects);
    };

    const validateForm = () => {
        if (!name.trim()) {
            toast.error('Name is required');
            return false;
        }
        if (subjects.length === 0) {
            toast.error('At least one subject is required');
            return false;
        }
        for (let { subject, score } of subjects) {
            if (!subject.trim()) {
                toast.error('Subject name cannot be empty');
                return false;
            }
            if (score === '' || score < 0 || score > 100) {
                toast.error('Score must be between 0 and 100');
                return false;
            }
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const totalScore = subjects.reduce((sum, s) => sum + Number(s.score), 0);
        const percentage = totalScore / subjects.length;
        const rating = getRating(percentage);

        const formData = {
            name,
            subjects,
            percentage: percentage.toFixed(2),
            rating
        };

        setIsSubmitting(true);
        try {
            await onSubmit(formData);
            if (!initialData) {
                setName('');
                setSubjects([{ subject: '', score: '' }]);
            }
            toast.success(initialData ? 'Student updated successfully!' : 'Student added successfully!');
        } catch (error) {
            toast.error(error.message || 'Something went wrong');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="student-form">
            <div className="form-group">
                <label>Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSubmitting}
                />
            </div>

            <label>Subjects & Scores:</label>
            {subjects.map((entry, index) => (
                <div className="form-group" key={index}>
                    <input
                        type="text"
                        placeholder="Subject"
                        value={entry.subject}
                        onChange={(e) => handleSubjectChange(index, 'subject', e.target.value)}
                        disabled={isSubmitting}
                    />
                    <input
                        type="number"
                        placeholder="Score"
                        value={entry.score}
                        onChange={(e) => handleSubjectChange(index, 'score', e.target.value)}
                        min="0"
                        max="100"
                        disabled={isSubmitting}
                    />
                    {subjects.length > 1 && (
                        <button type="button" onClick={() => removeSubject(index)} disabled={isSubmitting}>
                            ❌
                        </button>
                    )}
                </div>
            ))}

            <button type="button" onClick={addSubject} disabled={isSubmitting}>
                ➕ Add Subject
            </button>

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : (initialData ? 'Update Student' : 'Add Student')}
            </button>
        </form>
    );
};

export default StudentForm;
