import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StudentList = ({ onEdit }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/students');
      setStudents(response.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch students');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      setStudents((prev) => prev.filter((student) => student._id !== id));
    } catch (err) {
      setError('Failed to delete student');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  if (loading) return <p>Loading students...</p>;
  if (error) return <p>{error}</p>;
  if (students.length === 0) return <p>No students found.</p>;

  return (
    <div className="student-list">
      <h2>Student List</h2>
      {students.map((student) => (
        <div key={student._id} className="student-card">
          <h3>{student.name}</h3>
          <p><strong>Subjects:</strong></p>
          <ul>
            {student.subjects.map((subj, index) => (
              <li key={index}>
                {subj.subject} - {subj.score}%
              </li>
            ))}
          </ul>
          <p><strong>Percentage:</strong> {student.percentage}%</p>
          <p><strong>Rating:</strong> {student.rating}</p>

          <div className="button-group">
            <button onClick={() => handleDelete(student._id)} className="delete-button">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentList;
