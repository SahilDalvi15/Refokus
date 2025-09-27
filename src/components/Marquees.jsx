import React from 'react'
import Marquee from './Marquee'

const Marquees = () => {
    var images = [
        ["/awards1.svg", "/Remind.svg", "/spotify.svg", "/Webflow.svg","/awards1.svg", "/Remind.svg", "/spotify.svg", "/Webflow.svg","/awards1.svg", "/Remind.svg", "/spotify.svg"],
        ["/awards1.svg", "/Remind.svg", "/spotify.svg", "/Webflow.svg","/awards1.svg", "/Remind.svg", "/spotify.svg", "/Webflow.svg","/awards1.svg", "/Remind.svg", "/spotify.svg"]
    ]
  return (
    <div className='py-20 mt-20 w-full relative overflow-hidden'>
        {images.map((item,index) => <Marquee key={index} direction={index ===0? "left": "right"} imagesurls={item}/>)}
      
    </div>
  )
}

export default Marquees
