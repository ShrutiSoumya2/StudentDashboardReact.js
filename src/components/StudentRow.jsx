import { useState } from 'react'

function StudentRow({ index, student, onUpdateScore, onDeleteStudent }) {
  const [val,   setVal]   = useState(student.score)
  const [saved, setSaved] = useState(false)
  const isPassing = student.score >= 40

  const handleSave = () => {
    onUpdateScore(student.id, val)
    setSaved(true)
    setTimeout(() => setSaved(false), 1200)
  }

  const scoreColor =
    student.score >= 75 ? 'score-high' :
    student.score >= 40 ? 'score-mid'  : 'score-low'

  return (
    <tr className="student-row">
      <td className="cell-index">{index}</td>

      <td className="cell-name">
        <div className="name-avatar">{student.name.charAt(0)}</div>
        {student.name}
      </td>

      <td className="cell-score">
        <span className={`score-num ${scoreColor}`}>{student.score}</span>
        <div className="score-bar-track">
          <div
            className={`score-bar-fill ${scoreColor}`}
            style={{ width: `${student.score}%` }}
          />
        </div>
      </td>

      <td className="cell-status">
        <span className={`badge ${isPassing ? 'badge-pass' : 'badge-fail'}`}>
          <span className="badge-dot" />
          {isPassing ? 'Pass' : 'Fail'}
        </span>
      </td>

      <td className="cell-update">
        <div className="update-group">
          <input
            type="number"
            value={val}
            min="0"
            max="100"
            onChange={e => setVal(e.target.value)}
            className="score-input"
          />
          <button
            onClick={handleSave}
            className={`btn-save${saved ? ' btn-saved' : ''}`}
          >
            {saved ? '✓' : 'Save'}
          </button>
        </div>
      </td>

      <td className="cell-delete">
        <button
          onClick={() => onDeleteStudent(student.id)}
          className="btn-delete"
          title="Remove student"
        >
          ✕
        </button>
      </td>
    </tr>
  )
}

export default StudentRow