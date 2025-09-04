import React from 'react'
import { Navigate } from 'react-router-dom'
import AuthContextProvider from '../Context/AuthContext.jsx'
import { authContext } from '../Context/AuthContext.jsx';
import  { useContext } from 'react'

export default function ProtectedAuthRoute({children}) {

  const {isLoggend} = useContext(authContext)

    return !isLoggend ? children : <Navigate to = "/"/>
}
