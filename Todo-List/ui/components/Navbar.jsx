import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.bundle.js"

const Navbar = () => {
  const location = useLocation()
  const [token, setToken] = useState(' ')
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('token'))
    setToken(data)
  }, [location.pathname])
  const handleLogOut = () => {
    localStorage.removeItem("token")
  }
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            TO DO
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              {!token ? <>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/register">
                    Register
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Login
                  </Link>
                </li>
              </> :
                <>
                  <li className="nav-item">
                    <Link className="nav-link active" aria-current="page" to="/create">
                      Create
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link active" aria-current="page" to="/view">
                      View
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link active" aria-current="page" to="/edit">
                      Edit
                    </Link>
                  </li>
                  <li className="nav-item ms-5">
                    <Link className="nav-link active" onClick={handleLogOut()} to="/">Logout</Link>
                  </li>
                </>}
            </ul>
          </div>
        </div>
      </nav>

    </>
  )
}

export default Navbar