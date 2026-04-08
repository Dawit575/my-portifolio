import React from 'react'
import './ServiceCard.css';
import { Link } from 'react-router-dom';
function ServiceCard({CardID, CardTitle, CardDesc}) {
  return (
    <div className='serviceCard'>
        <h2>{CardID}</h2>
        <h1>{CardTitle}</h1>
        <p>
            {CardDesc}
        </p>
        <Link to = "" className='readMore'>Read More</Link>
    </div>
  )
}
export default ServiceCard;