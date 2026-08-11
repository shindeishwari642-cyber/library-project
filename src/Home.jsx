import React from 'react'
import './App.css'
import { FaBookOpen } from "react-icons/fa";
import { IoGridOutline } from "react-icons/io5";
import { IoMdContacts } from "react-icons/io";

const Home = () => {
  return (
    <div id='j'>
      <div>Welcome to</div>
      <h id='a'>MyLibrary</h>
      <p>your one-stop place to discover<br></br>read and explore books.</p>
      <button id='b'>Browse Book </button><br></br><br></br>

      <div>
      <img className='ww'  src="https://www.shutterstock.com/image-vector/three-colorful-vector-illustrations-books-600w-2696274549.jpg" alt="" />
      </div>

      <div className='b'>
        <div className='o'>
          <FaBookOpen />
      <p><b>Huge Collection</b><br></br>Thousands of books<br></br>for every reader.</p>
      
      </div>

      <div className='oo'>
        <IoGridOutline />
      <p><b>All Categories</b><br></br>Fiction,Non-fiction,<br></br>Academic and more.</p>
      </div>
       
       <div className='ooo'>
        <IoMdContacts />
      <p><b>Always Available</b><br></br>Access anytime,<br></br>anywhere.</p>
      </div>

      </div>

    </div>
  )
}

export default Home
