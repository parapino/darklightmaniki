import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

export default function App() {

  const [dark, setDark] = useState(false)
  

  return (
    <div className={`max-w-7xl mx-auto ${dark && "dark"}`}>
      <Navbar  dark={dark} setdark={setDark} />
      <Hero/>
    </div>
  )
}
