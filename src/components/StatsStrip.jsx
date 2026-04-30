function StatsStrip({ total, passing, failing, avg }) {
  const passRate = total ? Math.round((passing / total) * 100) : 0

  const stats = [
    { label: 'Total',     value: total,    accent: 'accent-blue'  },
    { label: 'Passed',    value: passing,  accent: 'accent-teal'  },
    { label: 'Failed',    value: failing,  accent: 'accent-red'   },
    { label: 'Avg Score', value: avg,      accent: 'accent-gold'  },
    { label: 'Pass Rate', value: `${passRate}%`, accent: 'accent-sky' },
  ]

  return (
    <section className="stats-strip">
      {stats.map(s => (
        <div key={s.label} className="stat-card">
          <span className="stat-label">{s.label}</span>
          <span className={`stat-value ${s.accent}`}>{s.value}</span>
        </div>
      ))}
    </section>
  )
}

export default StatsStrip