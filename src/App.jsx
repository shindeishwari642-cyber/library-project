import React from 'react'
import Home from './Home'
import Books from './Books'
import About from './About'
import {Route,Routes,Link} from "react-router-dom"
import './App.css'
import ErrorPage from './ErrorPage'

const App = () => {
  return (
    <div>
      MyLibrary
      <div className='a'>
        
     <Link to='/'>Home</Link>
     <Link to='/Books'>Books</Link>
     <Link to='/About'>About</Link>  

      </div>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/Books'element={<Books></Books>}></Route>
        <Route path='/About' element={<About></About>}></Route>
      </Routes>

    </div>
  )
}

export default App
