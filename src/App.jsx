
import { useState } from 'react';
import './App.css';

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: 'Rahul', age: 22, course: 'M.Sc. Computer Science' },
    { id: 2, name: 'Priya', age: 21, course: 'BCA' }
  ]);

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');

  function addStudent(e) {
    e.preventDefault();

    if (!name || !age || !course) {
      alert('Please fill all fields');
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      age: age,
      course: course
    };

    setStudents([...students, newStudent]);

    setName('');
    setAge('');
    setCourse('');
  }

  function deleteStudent(id) {
    setStudents(students.filter(student => student.id !== id));
  }

  return (
    <div className="container">

      <h1>Student Management App</h1>

      <form onSubmit={addStudent}>

        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <button type="submit">Add Student</button>

      </form>

      <h2>Student Records</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.course}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
