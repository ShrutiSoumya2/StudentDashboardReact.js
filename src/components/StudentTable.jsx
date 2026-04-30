import StudentRow from './StudentRow'

function StudentTable({ students, onUpdateScore, onDeleteStudent }) {
  return (
    <section className="panel table-panel">
      <div className="panel-header">
        <span className="panel-dot" />
        <span className="panel-label">Student Records</span>
        <span className="panel-tag">{students.length} entries</span>
      </div>
      <div className="table-scroll">
        <table className="scoreboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Score</th>
              <th>Status</th>
              <th>Update</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, i) => (
              <StudentRow
                key={student.id}
                index={i + 1}
                student={student}
                onUpdateScore={onUpdateScore}
                onDeleteStudent={onDeleteStudent}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default StudentTable