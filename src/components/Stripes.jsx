import React from 'react'
import Stripe from './Stripe'

const Stripes = () => {
const data = [
  { url: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg", number: 48 },
  { url: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg", number: 2 },
  { url: "/awards1.svg", number: 11 },
  { url: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg", number: 48 },
  { url: "https://upload.wikimedia.org/wikipedia/commons/3/38/HTML5_Badge.svg", number: 2 },
  { url: "https://upload.wikimedia.org/wikipedia/commons/6/62/CSS3_logo.svg", number: 11 },
];

  return (
    <div className='flex items-center mt-20'>
       {data.map((elem, index) =>(
        <Stripe key={index} val={elem}/>
       ))}
    </div>
    
  )
}

export default Stripes
