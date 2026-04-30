function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <p className="header-eyebrow">
          <span className="eyebrow-dot" />
        </p>
        <h1 className="header-title">
          Student <span className="title-accent">Scoreboard</span>
        </h1>
        <div className="header-rule" />
      </div>
    </header>
  )
}

export default Header