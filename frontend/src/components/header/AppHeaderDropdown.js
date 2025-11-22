// // import React from 'react'
// // import {
// //   CAvatar,
// //   CBadge,
// //   CDropdown,
// //   CDropdownDivider,
// //   CDropdownHeader,
// //   CDropdownItem,
// //   CDropdownMenu,
// //   CDropdownToggle,
// // } from '@coreui/react'
// // import {
// //   cilBell,
// //   cilCreditCard,
// //   cilCommentSquare,
// //   cilEnvelopeOpen,
// //   cilFile,
// //   cilLockLocked,
// //   cilSettings,
// //   cilTask,
// //   cilUser,
// // } from '@coreui/icons'
// // import CIcon from '@coreui/icons-react'

// // import avatar8 from '../../assets/images/avatars/8.jpg'

// // const AppHeaderDropdown = () => {
// //   return (
// //     <CDropdown variant="nav-item">
// //       <CDropdownToggle placement="bottom-end" className="py-0 pe-0" caret={false}>
// //         <CAvatar src={avatar8} size="md" />
// //       </CDropdownToggle>
// //       <CDropdownMenu className="pt-0" placement="bottom-end">
// //         <CDropdownHeader className="bg-body-secondary fw-semibold mb-2">Account</CDropdownHeader>
// //         <CDropdownItem href="#">
// //           <CIcon icon={cilBell} className="me-2" />
// //           Updates
// //           <CBadge color="info" className="ms-2">
// //             42
// //           </CBadge>
// //         </CDropdownItem>
// //         {/* <CDropdownItem href="#">
// //           <CIcon icon={cilEnvelopeOpen} className="me-2" />
// //           Messages
// //           <CBadge color="success" className="ms-2">
// //             42
// //           </CBadge>
// //         </CDropdownItem> */}
// //         {/* <CDropdownItem href="#">
// //           <CIcon icon={cilTask} className="me-2" />
// //           Tasks
// //           <CBadge color="danger" className="ms-2">
// //             42
// //           </CBadge>
// //         </CDropdownItem> */}
// //         {/* <CDropdownItem href="#">
// //           <CIcon icon={cilCommentSquare} className="me-2" />
// //           Comments
// //           <CBadge color="warning" className="ms-2">
// //             42
// //           </CBadge>
// //         </CDropdownItem> */}
// //         {/* <CDropdownHeader className="bg-body-secondary fw-semibold my-2">Settings</CDropdownHeader> */}
// //         <CDropdownItem href="#">
// //           <CIcon icon={cilUser} className="me-2" />
// //           Profile
// //           <CDropdownItem href="#">
// //             <CIcon icon={cilCreditCard} className="me-2" />
// //             Payments
// //             {/* <CBadge color="secondary" className="ms-2">
// //             42
// //           </CBadge> */}
// //           </CDropdownItem>
// //           <CDropdownItem href="#">
// //           <CIcon icon={cilSettings} className="me-2" />
// //           Login
// //         </CDropdownItem>
// //         </CDropdownItem>
// //         <CDropdownItem href="#">
// //           <CIcon icon={cilFile} className="me-2" />
// //           Signup
// //           {/* <CBadge color="primary" className="ms-2">
// //             42
// //           </CBadge> */}
// //         </CDropdownItem>
// //         <CDropdownDivider />
// //         <CDropdownItem href="#">
// //           <CIcon icon={cilLockLocked} className="me-2" />
// //           Logout
// //         </CDropdownItem>
// //       </CDropdownMenu>
// //     </CDropdown>
// //   )
// // }

// // export default AppHeaderDropdown
// import React, { useContext } from 'react'
// import {
//   CDropdown,
//   CDropdownMenu,
//   CDropdownToggle,
//   CDropdownItem,
//   CDropdownDivider,
// } from '@coreui/react'
// import CIcon from '@coreui/icons-react'
// import { cilUser, cilCreditCard, cilAccountLogout, cilShieldAlt, cilUserPlus } from '@coreui/icons'
// import { useNavigate } from 'react-router-dom'
// import { AuthContext } from '../../views/pages/AuthContext'

// const AppHeaderDropdown = () => {
//   const { user, logout } = useContext(AuthContext)
//   const go = useNavigate()

//   return (
//     <CDropdown variant="nav-item">
//       <CDropdownToggle placement="bottom-end" className="py-0" caret={false}>
//         {/* If user logged in → show their profile image */}
//         {user?.image ? (
//           <img
//             src={user.image}
//             alt="Profile"
//             className="rounded-circle"
//             style={{ width: '40px', height: '40px', objectFit: 'cover' }}
//           />
//         ) : (
//           // Default icon if no login
//           <CIcon icon={cilUser} size="xl" />
//         )}
//       </CDropdownToggle>

//       <CDropdownMenu className="pt-0">
//         {user ? (
//           <>
//             {/* Username Display */}
//             <CDropdownItem header className="fw-bold text-center">
//               {user.username}
//             </CDropdownItem>

//             <CDropdownItem onClick={() => go('/profile')}>
//               <CIcon icon={cilUser} className="me-2" />
//               Profile
//             </CDropdownItem>

//             <CDropdownItem onClick={() => go('/payment')}>
//               <CIcon icon={cilCreditCard} className="me-2" />
//               Payment
//             </CDropdownItem>

//             <CDropdownDivider />

//             <CDropdownItem
//               onClick={() => {
//                 logout()
//                 go('/login')
//               }}
//             >
//               <CIcon icon={cilAccountLogout} className="me-2" />
//               Logout
//             </CDropdownItem>
//           </>
//         ) : (
//           <>
//             <CDropdownItem onClick={() => go('/login')}>
//               <CIcon icon={cilShieldAlt} className="me-2" />
//               Login
//             </CDropdownItem>

//             <CDropdownItem onClick={() => go('/register')}>
//               <CIcon icon={cilUserPlus} className="me-2" />
//               Signup
//             </CDropdownItem>
//           </>
//         )}
//       </CDropdownMenu>
//     </CDropdown>
//   )
// }

// export default AppHeaderDropdown
import React, { useContext } from 'react'
import {
  CDropdown,
  CDropdownMenu,
  CDropdownToggle,
  CDropdownItem,
  CDropdownDivider,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilUser, cilCreditCard, cilAccountLogout, cilShieldAlt, cilUserPlus } from '@coreui/icons'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../views/pages/AuthContext'

const AppHeaderDropdown = () => {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const getProfileImage = () => {
    if (!user?.image) return null
    // که image string وي (filename) → بشپړ URL ته واړوه
    if (user.image instanceof File) {
      return URL.createObjectURL(user.image)
    } else {
      // Backend uploads folder
      return `http://localhost:8000/uploads/${user.image}?t=${Date.now()}`
    }
  }

  return (
    <CDropdown variant="nav-item">
      <CDropdownToggle placement="bottom-end" className="py-0" caret={false}>
        {user ? (
          <img
            src={getProfileImage()}
            alt="Profile"
            className="rounded-circle"
            style={{ width: '40px', height: '40px', objectFit: 'cover' }}
          />
        ) : (
          <CIcon icon={cilUser} size="xl" />
        )}
      </CDropdownToggle>

      <CDropdownMenu className="pt-0">
        {user ? (
          <>
            <CDropdownItem header className="fw-bold text-center">
              {user.username}
            </CDropdownItem>

            <CDropdownItem onClick={() => navigate('/profile')}>
              <CIcon icon={cilUser} className="me-2" />
              Profile
            </CDropdownItem>

            <CDropdownItem onClick={() => navigate('/payment')}>
              <CIcon icon={cilCreditCard} className="me-2" />
              Payment
            </CDropdownItem>

            <CDropdownDivider />

            <CDropdownItem
              onClick={() => {
                logout()
                navigate('/login')
              }}
            >
              <CIcon icon={cilAccountLogout} className="me-2" />
              Logout
            </CDropdownItem>
          </>
        ) : (
          <>
            <CDropdownItem onClick={() => navigate('/login')}>
              <CIcon icon={cilShieldAlt} className="me-2" />
              Login
            </CDropdownItem>

            <CDropdownItem onClick={() => navigate('/register')}>
              <CIcon icon={cilUserPlus} className="me-2" />
              Signup
            </CDropdownItem>
          </>
        )}
      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
