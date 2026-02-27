import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
function Footer() {
  return (
    <div>
      <div>
<div className='bg-black'>
  
  <div className='d-flex ' style={{paddingLeft:"600px" ,marginTop:"200px"}}>
   <div className='m-4 text-secondary'> <FaFacebook /></div>
    <div className='m-4 text-secondary'><FaTwitter /></div>
    <div className='m-4 text-secondary'><FaInstagram /></div >
    <div className='m-4 text-secondary'><FaGithub /></div>
    <div className='m-4 text-secondary'><FaLinkedin /></div>
  </div>
  <div  style={{padding:"10px"}}>
    <ul className='row'>
        {/* <li className='col-3 text-black'>
          <img style={{width:"312px",height:"200px",borderRadius:"20px"}} src="https://myinstantcv.com/banner.png" alt="" />
        </li> */}
      <li className=' col-4 my-2 text-secondary'>
        <p > - About us</p>
        <p>- Hels/Support</p>
        <h2 className='mt-5 text-secondary'>Make your Resume</h2>
        </li>
      {/* <li className='col-4 my-2 text-white'>Hels/Support</li> */}
      <li className='col-4 my-2 text-secondary'>
        <p>- Privacy Policy</p>
        <p>- Terms & Conditions</p>
        </li>
      {/* <li className='col-4 my-2 text-white'>Terms & Conditions</li> */}
      <li className='col-4 my-2 text-secondary'>
        <p> - Contact Us</p>
        <p> - Feedback</p>
        </li>
      {/* <li className='col-4 my-2 text-white'>Feedback</li> */}
    </ul>
    
  </div>
  <p className='text-secondary text-center mx-4' style={{paddingBottom:"15px"}}>Copyright © 2018 make your resume simple and clear</p>
  
</div>
      </div>
    </div>
  )
}

export default Footer
