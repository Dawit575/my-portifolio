import React from 'react'
import './Portifolio.css'
import PortCard from '../PortifolioCard/PortCard';
import image1 from '../../assets/h2.avif'
import image2 from '../../assets/h1.avif'
import image3 from '../../assets/h3.avif'
import image4 from '../../assets/h4.avif'
import image5 from '../../assets/h5.avif'
import image6 from '../../assets/h6.avif'
function Portifolio() {
  return (
    <div className='portifolio'>
        <div className="portifolioTitle">
            <h1>My Latest Work</h1>
        </div>
        <div className='PortifolioComponent'>
          <PortCard portifolioImage={image1} 
          PortifolioHeadLine={"Alpha Tube Portifolio Website"}/>
          <PortCard portifolioImage={image2}
          PortifolioHeadLine={"Alpha Tube Portifolio Website"}/>
          <PortCard portifolioImage={image3} 
          PortifolioHeadLine={"Alpha Tube Portifolio Website"}/>
          <PortCard portifolioImage={image4} 
          PortifolioHeadLine={"Alpha Tube Portifolio Website"}/>
          <PortCard portifolioImage={image5} 
          PortifolioHeadLine={"Alpha Tube Portifolio Website"}/>
          <PortCard portifolioImage={image6} 
          PortifolioHeadLine={"Alpha Tube Portifolio Website"}/>
        </div>
    </div>
  )
}

export default Portifolio