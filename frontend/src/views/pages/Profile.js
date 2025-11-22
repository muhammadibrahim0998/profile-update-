import React, { useState, useContext, useEffect } from 'react'
import { AuthContext } from './AuthContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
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

const Profile = () => {
  const { user, setUser, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', image: null })

  useEffect(() => {
    if (user) {
      setForm({
        username: user.username,
        email: user.email,
        password: '',
        image: user.image || null,
      })
    }
  }, [user])

  const handleImage = (e) => setForm({ ...form, image: e.target.files[0] })

  const saveChanges = async () => {
    try {
      const data = new FormData()
      data.append('username', form.username)
      data.append('email', form.email)
      if (form.password) data.append('password', form.password)
      if (form.image instanceof File) data.append('image', form.image)

      const res = await axios.put(`http://localhost:8000/api/users/${user.id}`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
          token: `Bearer ${user.token}`,
        },
      })

      alert(res.data)

      // Update context and localStorage with new data
      const updated = {
        ...user,
        username: form.username,
        email: form.email,
        image: form.image instanceof File ? form.image.name : form.image,
      }
      setUser(updated)
      localStorage.setItem('user', JSON.stringify(updated))
    } catch (err) {
      console.error(err)
      alert('Profile update failed.')
    }
  }

  return (
    <div className="bg-light min-vh-100 d-flex flex-column align-items-center py-5">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <CCard className="shadow-sm">
              <CCardBody>
                <h2 className="mb-4 text-center">My Profile</h2>

                {/* Profile Image */}
                <div className="text-center mb-4">
                  {form.image && (
                    <img
                      src={
                        form.image instanceof File
                          ? URL.createObjectURL(form.image)
                          : `http://localhost:8000/uploads/${form.image}?t=${Date.now()}`
                      }
                      alt="Profile"
                      className="rounded-circle"
                      style={{ width: 120, height: 120, objectFit: 'cover' }}
                    />
                  )}
                </div>

                <CForm>
                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilUser} />
                    </CInputGroupText>
                    <CFormInput
                      value={form.username}
                      onChange={(e) => setForm({ ...form, username: e.target.value })}
                    />
                  </CInputGroup>

                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilEnvelopeOpen} />
                    </CInputGroupText>
                    <CFormInput
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </CInputGroup>

                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilLockLocked} />
                    </CInputGroupText>
                    <CFormInput
                      type="password"
                      placeholder="New Password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                  </CInputGroup>

                  <CFormLabel>Change Profile Image</CFormLabel>
                  <CFormInput type="file" onChange={handleImage} className="mb-4" />

                  <CButton color="primary" className="w-100 mb-3" onClick={saveChanges}>
                    Save Changes
                  </CButton>

                  <CButton
                    color="danger"
                    className="w-100"
                    onClick={() => {
                      logout()
                      navigate('/login')
                    }}
                  >
                    Logout
                  </CButton>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Profile
