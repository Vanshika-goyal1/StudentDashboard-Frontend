import logo from './logo.svg';
import './App.css';
import students from './data/students.json';
import Student from './Components/Student';
import {useState} from 'react';

function App() {
  console.log(students);
  const [selectedStudent , setSelectedStudent] = useState(null);
  return (
      <div>
      <h1>Student Dashboard</h1>
      <div className="student-container">

      {students.map((student, index) => (
        <Student
          key={index}
          name={student.firstName + " " + student.lastName}
          gender={student.gender}
          standard={student.std}
          onClick={() => setSelectedStudent(student.name)}
        />
      ))}


      {/* <Student name="Aarav Sharma" gender="Male" standard="10" onClick = {() => setSelectedStudent("Aarav Sharma")}></Student>
      <Student name="Ananya Singh" gender="Female" standard="9" onClick = {() => setSelectedStudent("Ananya Singh")}></Student>
      <Student name="Rohan Verma" gender="Male" standard="11" onClick = {() => setSelectedStudent("Rohan Verma")}></Student>
      <Student name="Sanya Gupta" gender="Female" standard="12" onClick = {() => setSelectedStudent("Sanya Gupta")}></Student> */}
      </div>

    {selectedStudent && (
      <div className="student-details">
        <h2>Student Details</h2>
        <p>Name: {selectedStudent}</p>
      </div>
    )}
    </div>
  );
}

export default App;
