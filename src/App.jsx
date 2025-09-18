import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const Students = [
    {id:1, name:"Anala", age:22}, 
    {id:2, name:"Amulya", age:23},
    {id:1, name:"Siddharth", age:20},
  ];
  return(
    <div>
    <h1>Students</h1>
    <table border ="1">
      <thead>
        <tr>
        <th>Name</th>
        <th>Age</th>
        </tr>
      </thead>
      <tbody>
        {
          Students.map((student)=>(
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
    </div>
  );
}

export default App
