import { useState } from 'react'
import Header from './components/Header'
import AddStudentForm from './components/AddStudentForm'
import StatsStrip from './components/StatsStrip'
import StudentTable from './components/StudentTable'
import './App.css'

const initialStudents = [
  { id: 1, name: 'Aarav Sharma',  score: 78 },
  { id: 2, name: 'Diya Mehta',    score: 35 },
  { id: 3, name: 'Rohan Verma',   score: 91 },
  { id: 4, name: 'Priya Nair',    score: 39 },
  { id: 5, name: 'Kabir Singh',   score: 55 },
]

function App() {
  const [students, setStudents] = useState(initialStudents)

  const updateScore = (id, newScore) => {
    setStudents(prev =>
      prev.map(s => s.id === id ? { ...s, score: Number(newScore) } : s)
    )
  }

  const addStudent = (name, score) => {
    setStudents(prev => [
      ...prev,
      { id: Date.now(), name, score: Number(score) }
    ])
  }

  const deleteStudent = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id))
  }

  const passing = students.filter(s => s.score >= 40).length
  const failing  = students.length - passing
  const avg      = students.length
    ? Math.round(students.reduce((a, s) => a + s.score, 0) / students.length)
    : 0

  return (
    <div className="app-wrapper">
      <Header />
      <main className="main-content">
        <AddStudentForm onAddStudent={addStudent} />
        <StatsStrip
          total={students.length}
          passing={passing}
          failing={failing}
          avg={avg}
        />
        <StudentTable
          students={students}
          onUpdateScore={updateScore}
          onDeleteStudent={deleteStudent}
        />
      </main>
    </div>
  )
}

export default App