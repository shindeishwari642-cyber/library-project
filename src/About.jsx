import React from 'react'
import { IoMdContacts } from "react-icons/io";
import { IoBook } from "react-icons/io5";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { BiSupport } from "react-icons/bi";


const About = () => {
  return (
    <div id='z'>
      <h className='c'>About MyLibrary</h>
      <p>MyLibrary is a digital library platfrom that<br></br>
      connects readers with a vast Collection of<br></br>
      book from various genres and Categories.<br></br><br></br>

      Our mission is to promote resding and make<br></br>
      knowleduge accessible to everyone,everywhere.
      </p>

      <div className='d'>

        <div className='cc'>
         <div id='sd'> <IoBook /></div>
        <p><b>Our Collection</b><br></br>we offer thousands of books<br></br>across multiple categories.</p>
        </div>

       <div className='iis'>
        <div id='sd'><IoMdContacts /></div>
        <p><b>Our Vision</b><br></br>To build a community of<br></br> lifelong readers.</p>
        </div>
         
         <div className='si'>
         <div id='sd'><VscWorkspaceTrusted /></div>
        <p><b>Quality & Trust</b><br></br>we ensure quality content<br></br>and a safe reading experience.</p>
        </div>
         
         <div className='is'>
          <div id='sd'><BiSupport /></div>
        <p><b>24/7 Support</b><br></br>we are here to help you<br></br>anytime,anywhere.</p>
        </div>
        <img id='is'src="https://wallpapercave.com/wp/wp9381423.jpg" alt="" />
        
        
      </div>
    </div>
  )
}

export default About
