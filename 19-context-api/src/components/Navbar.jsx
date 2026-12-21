import React from 'react'
import Nav2 from './Nav2'
import { ThemeDataContext } from '../context/ThemeContext'
import { useContext } from 'react'


const Navbar = (props) => {

const data=useContext(ThemeDataContext)
console.log(data)


  return (
    <div className='nav'>
      <h2>Coding School</h2>
      <Nav2 theme={props.theme}/>
    </div>
  )
}

export default Navbar
