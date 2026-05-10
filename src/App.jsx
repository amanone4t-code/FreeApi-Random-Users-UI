import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)

  const fetchUsers = async (pageNum = 1) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`https://api.freeapi.app/api/v1/public/randomusers?page=${pageNum}&limit=12`)
      const data = await response.json()
      setUsers(data.data.data)
    } catch (err) {
      setError('Failed to fetch users. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers(page)
  }, [page])

  const handlePrev = () => {
    if (page > 1) setPage(p => p - 1)
  }

  const handleNext = () => {
    setPage(p => p + 1)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Random Users</h1>
        <p>Discover people from around the world</p>
      </header>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      ) : error ? (
        <div className="error">
          <p>{error}</p>
          <button onClick={() => fetchUsers(page)}>Retry</button>
        </div>
      ) : (
        <>
          <div className="users-grid">
            {users.map((user) => (
              <div key={user.login.uuid} className="user-card">
                <div className="card-header">
                  <img
                    src={user.picture.large}
                    alt={`${user.name.first} ${user.name.last}`}
                    className="avatar"
                  />
                  <span className={`gender-badge ${user.gender}`}>
                    {user.gender === 'male' ? '♂' : '♀'}
                  </span>
                </div>
                <div className="card-body">
                  <h2 className="name">
                    {user.name.title} {user.name.first} {user.name.last}
                  </h2>
                  <div className="info-row">
                    <span className="label">Age</span>
                    <span className="value">{user.dob.age} years</span>
                  </div>
                  <div className="info-row">
                    <span className="label">Location</span>
                    <span className="value">
                      {user.location.city}, {user.location.country}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="label">Nationality</span>
                    <span className="value">{user.nat}</span>
                  </div>
                  <div className="info-row">
                    <span className="label">Email</span>
                    <a href={`mailto:${user.email}`} className="value email">
                      {user.email}
                    </a>
                  </div>
                  <div className="info-row">
                    <span className="label">Phone</span>
                    <span className="value">{user.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination">
            <button onClick={handlePrev} disabled={page === 1}>
              ← Previous
            </button>
            <span className="page-info">Page {page}</span>
            <button onClick={handleNext} disabled={page >= 50}>
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default App
