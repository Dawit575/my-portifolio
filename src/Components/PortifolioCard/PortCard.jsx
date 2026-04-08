import React from 'react'
import './PortCard.css';
import { Link } from 'react-router-dom';
function PortCard({portifolioImage, PortifolioHeadLine}) {
  return (
    <div className='portCard'>
        <div className="imageHeadLine">
            <img src={portifolioImage} alt="" />
            <Link to={""}>{PortifolioHeadLine}</Link>
        </div>
    </div>
  )
}

export default PortCard