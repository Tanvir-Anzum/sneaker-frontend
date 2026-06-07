import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useEffect, useState } from 'react'

function ProtectedRoute({ children }) {
  const { user, logout } = useAuth()
  const [verified, setVerified] = useState(null)

  useEffect(() => {
    const verify = async () => {
      if (!user) {
        setVerified(false)
        return
      }

      try {
        const res = await fetch('http://localhost:5000/api/users/verify', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        })

        if (res.ok) {
          setVerified(true)
        } else {
          logout()
          setVerified(false)
        }
      } catch (err) {
        logout()
        setVerified(false)
      }
    }

    verify()
  }, [user])

  if (verified === null) return <p>Loading...</p>
  if (!verified) return <Navigate to="/login" />
  return children
}

export default ProtectedRoute