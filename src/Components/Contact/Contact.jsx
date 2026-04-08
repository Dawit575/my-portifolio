import React from 'react'
import './Contact.css'
function Contact() {
  return (
    <div className='contact'>
        <div className='contactTitle'>
            <h1>Contact With Me.</h1>
        </div>
        <div className="contactBody">
        <div className='contacTLeft'>
            <h1>Let's Talk</h1>
            <p>
               If you are looking for a full-stack web developer, 
               feel free to contact me through the following social media platforms
            </p>
            <ul>
                <li>
                    <span>Email : - </span>
                    dawittadesse56@gmail.com
                </li>
                 <li>
                    <span>Phone : - </span>
                    +251963860446
                </li>
                 <li>
                    <span>Location : - </span>
                   Injibara, Ethiopia
                </li>
            </ul>
        </div>
        <div className='contactRight'>
          <label htmlFor="">Your Name</label>
          <input type="text" placeholder='Please Enter Your Name'/>
            <label htmlFor="">Your Email</label>
          <input type="email" placeholder='Please Enter Your Email'/>
            <label htmlFor="">Please Enter Your Message</label>
          <input type="text" placeholder='Please Enter Your Message'/>
          <button>Submit</button>
        </div>
        </div>
         
    </div>
  )
}

export default Contact