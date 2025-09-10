import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../components/ui/NavBar'
import Footer from '../components/ui/Footer'

export default function MainLayout({numCartItems}) {
  return (
    <div>
      <NavBar numCartItems = {numCartItems}/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

