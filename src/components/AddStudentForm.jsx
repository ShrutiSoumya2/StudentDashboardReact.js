import { useState } from 'react'

function AddStudentForm({ onAddStudent }) {
  const [name,  setName]  = useState('')
  const [score, setScore] = useState('')
  const [flash, setFlash] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || score === '') return
    onAddStudent(name.trim(), score)
    setName('')
    setScore('')
    setFlash(true)
    setTimeout(() => setFlash(false), 600)
  }

  return (
    <section className={`panel form-panel${flash ? ' panel-flash' : ''}`}>
      <div className="panel-header">
        <span className="panel-dot" />
        <span className="panel-label">Register Student</span>
        <span className="panel-tag">New Entry</span>
      </div>
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="form-input"
        />
        <input
          type="number"
          placeholder="Score (0–100)"
          value={score}
          min="0"
          max="100"
          onChange={e => setScore(e.target.value)}
          className="form-input score-field"
        />
        <button type="submit" className="btn-add">+ Add</button>
      </form>
    </section>
  )
}

export default AddStudentForm