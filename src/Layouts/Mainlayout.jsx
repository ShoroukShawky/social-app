import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../Components/Navbar'
export default function Mainlayout() {
  return <>
     <Navbar/>
     <div className='container'>
       <Outlet/>
     </div>
  </>
}
