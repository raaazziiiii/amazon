import React, { useContext } from 'react'
import { Navigate as RouterNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const RequireAuth = ({ children }) => {
  const { token } = useContext(ShopContext)

  return token ? children : <RouterNavigate to='/login' replace />
}

export default RequireAuth
