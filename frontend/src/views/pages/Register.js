import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../../views/pages/AuthContext'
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
  CFormLabel,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilUser, cilEnvelopeOpen, cilLockLocked } from '@coreui/icons'

const Register = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    image: null,
  })

  const handleImage = (e) => {
    setForm({ ...form, image: e.target.files[0] })
  }

  const submit = async (e) => {
    e.preventDefault()

    try {
      const formData = new FormData()
      formData.append('username', form.username)
      formData.append('email', form.email)
      formData.append('password', form.password)
      if (form.image) formData.append('image', form.image)

      await axios.post('http://localhost:8000/api/auth/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      // Registration success → redirect to login
      alert('Account created successfully! Please login.')
      navigate('/login') // go to login page
    } catch (err) {
      console.error(err)
      alert('Registration failed. Check console for details.')
    }
  }

  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <CCard className="p-4 shadow-sm">
              <CCardBody>
                <h1 className="mb-4 text-center">Register</h1>

                {form.image && (
                  <div className="text-center mb-3">
                    <img
                      src={URL.createObjectURL(form.image)}
                      className="rounded-circle"
                      style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                      alt="preview"
                    />
                  </div>
                )}

                <CForm onSubmit={submit}>
                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilUser} />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="Username"
                      value={form.username}
                      onChange={(e) => setForm({ ...form, username: e.target.value })}
                      required
                    />
                  </CInputGroup>

                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilEnvelopeOpen} />
                    </CInputGroupText>
                    <CFormInput
                      type="email"
                      placeholder="Email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </CInputGroup>

                  <CInputGroup className="mb-3">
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

                  <CFormLabel>Profile Image</CFormLabel>
                  <CFormInput type="file" onChange={handleImage} className="mb-4" />

                  <CButton type="submit" color="success" className="w-100 mb-3">
                    Create Account
                  </CButton>

                  <div className="text-center">
                    Already have an account? <a href="/login">Login</a>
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

export default Register
