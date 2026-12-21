import logo from './logo.svg';
import './App.css';
import students from './data/students.json';
import Student from './Components/Student';
import {useState} from 'react';

function App() {
  console.log(students);
  const [selectedStudent , setSelectedStudent] = useState(null);

  const totalStudents = students.length;
  const boys = students.filter((student) => student.gender === "Male").length;
  const girls = students.filter((student) => student.gender === "Female").length;

  return (
    <div>
    <h1>Student Dashboard</h1>

      <div className="summary-container">
        <div className="summary-card">
          <h3>Total Students</h3>
          <h2>{totalStudents}</h2>
        </div>

        <div className="summary-card">
          <h3>Boys</h3>
          <h2>{boys}</h2>
        </div>

        <div className="summary-card">
          <h3>Girls</h3>
          <h2>{girls}</h2>
        </div>

      </div>

      <div className="student-container">
          {students.map((student, index) => (
            <Student
              key={index}
              name={student.firstName + " " + student.lastName}
              gender={student.gender}
              standard={student.std}
              onClick={() => setSelectedStudent(student)}
            />
          ))}
      </div>

      {/* <Student name="Aarav Sharma" gender="Male" standard="10" onClick = {() => setSelectedStudent("Aarav Sharma")}></Student>
      <Student name="Ananya Singh" gender="Female" standard="9" onClick = {() => setSelectedStudent("Ananya Singh")}></Student>
      <Student name="Rohan Verma" gender="Male" standard="11" onClick = {() => setSelectedStudent("Rohan Verma")}></Student>
      <Student name="Sanya Gupta" gender="Female" standard="12" onClick = {() => setSelectedStudent("Sanya Gupta")}></Student> */}

    {selectedStudent && (
      <div className="student-details">
        <h2>Student Details</h2>
        <p>Name: {selectedStudent.firstName} {selectedStudent.lastName}</p>
        <p>Gender: {selectedStudent.gender}</p>
        <p>Standard: {selectedStudent.std}</p>

        <h3>Subject Marks</h3>
        {selectedStudent.subjects.map((subject, index) => (
          <p key={index}>
            {subject.subjectName}: {subject.marks}
          </p>
        ))} 
      </div>
    )}
    </div>
  );
}

export default App;
