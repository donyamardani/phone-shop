import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../Components/Navbare'
import Footer from '../Components/Footer'

export default function Layout() {
  return (
    <>
       <Navbar/>
       <Outlet/>
       <Footer/>
    </>
  )
}
