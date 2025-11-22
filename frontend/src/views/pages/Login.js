import React, { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from './AuthContext'
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'

const Login = () => {
  const { setUser } = useContext(AuthContext)
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  const submit = async (e) => {
    e.preventDefault()

    // Simple email validation
    if (!form.email.includes('@')) {
      alert('Please enter a valid email address.')
      return
    }

    try {
      const res = await axios.post('http://localhost:8000/api/auth/login', {
        email: form.email,
        password: form.password,
      })

      setUser(res.data) // Save logged-in user in context
      localStorage.setItem('user', JSON.stringify(res.data)) // Persist login
      navigate('/dashboard') // Redirect to dashboard
    } catch (err) {
      console.error(err)
      alert('Login failed. Check your email and password.')
    }
  }

  return (
    <div className="bg-gradient-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <CCard className="p-4 shadow-sm">
              <CCardBody>
                <h1 className="mb-4 text-center">Login</h1>
                <CForm onSubmit={submit}>
                  {/* Email input */}
                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilUser} />
                    </CInputGroupText>
                    <CFormInput
                      type="email"
                      placeholder="Email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </CInputGroup>

                  {/* Password input */}
                  <CInputGroup className="mb-4">
                    <CInputGroupText>
                      <CIcon icon={cilLockLocked} />
                    </CInputGroupText>
                    <CFormInput
                      type="password"
                      placeholder="Password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      required
                    />
                  </CInputGroup>

                  <CButton type="submit" color="primary" className="w-100 mb-3">
                    Login
                  </CButton>

                  <div className="text-center">
                    Don't have an account? <Link to="/register">Register</Link>
                  </div>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
