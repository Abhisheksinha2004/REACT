import React from 'react'
import Navbar from './components/Navbar'
import { useState } from 'react'
// import Nav2 from './components/Nav2'

const App = () => {
const [theme,setTheme]=useState('light')

  return (
    <div>
      <Navbar theme={theme}/>
      {/* <Nav2/> */}
    </div>
  )
}

export default App
