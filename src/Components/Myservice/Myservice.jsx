import React from 'react'
import './Myservice.css'
import ServiceCard from '../ServiceCard/ServiceCard'
function Myservice() {
  return (
    <div className='myservice'>
        <div className="serviceTitle">
            <h1>My Service</h1>
        </div>
        <div className="myservicesComponent">
         <ServiceCard CardID="01" CardTitle="Web Development"
          CardDesc="I do some research before starting my development
         to choose the right way for the job."/>
         <ServiceCard CardID="02" CardTitle="Fully Responsive" 
         CardDesc="I design my website
         for every screen size available and I
          make sure it looks grate on every devices."/>
         <ServiceCard CardID="03" CardTitle="Beatiful Code" 
         CardDesc="Working on projects, I write beatiful and 
         clean codes to make them better readable for any partner or client."/>
         <ServiceCard CardID="04" CardTitle="On Time" 
         CardDesc="Always responsible to complete any given projects on time."/>
         <ServiceCard CardID="05" CardTitle="Quik Learner" 
         CardDesc="I like to learn new things and I have the ability to learn it quikly."/>
         <ServiceCard CardID="06" CardTitle="Online"
         CardDesc="Easy to reach and happy to help."/>
        </div>
    </div>
  )
}

export default Myservice