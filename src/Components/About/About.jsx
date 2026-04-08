import React from 'react'
import './About.css';
import AboutImage from '../../assets/aboutImage.png'
function About() {
  return (
    <div className='About'>
        <div className="abouttitle">
            <h1>About Me</h1>
        </div>
        <div className="aboutBody">
            <div className="aboutImage">
                <img src={AboutImage} alt="About Image" />
            </div>
            <div className="DescandSkillSection">
               <div className="DescSection">
                 <p>
                I am a passionate and detail-oriented Software Engineering student 
                and aspiring Web Developer who loves turning ideas into real digital 
                experiences. I specialize in building modern, responsive, 
                and user-friendly websites using technologies like React, 
                JavaScript, HTML, and CSS.
            </p>
            <p>
                My goal is not just to write code, but to create clean, efficient, 
                and visually engaging solutions that solve real problems.
                 I am constantly learning new technologies and improving my 
                 skills to stay updated in the fast-growing world of software development.
            </p>
            <p>
                I enjoy working on creative web projects, designing modern interfaces, 
                and building applications that deliver real value to users. Whether it's 
                developing a portfolio website, designing a landing page, or building a web
                 application, I focus on quality, performance, and great user experience.
            </p>
               </div>
               <div className="aboutSkill">
                <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JAVASCRIPT</li>
                    <li>REACT</li>
                    <li>NODE JS</li>
                </ul>
               </div>
            </div>
        </div>
    </div>
  )
}

export default About