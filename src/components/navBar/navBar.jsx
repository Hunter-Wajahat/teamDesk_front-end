const Navbar = () => {
  const currentDate = new Date()
  return (
    <header className="app-topbar">
      <time className="app-date" dateTime={currentDate.toISOString().slice(0, 10)}>
        {currentDate.toLocaleDateString(undefined, {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })}
      </time>
    </header>
  )
}

export default Navbar
