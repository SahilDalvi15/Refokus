import React,{useState} from 'react'
import Product from './Product'
import { motion } from 'framer-motion'


const Products = () => {
    var products = [
        {title: "Arquitel", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Error debitis facere tempora adipisci ab possimus aspernatur repellendus.",live: true, case: false},
        {title: "TTR", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Error debitis facere tempora adipisci ab possimus aspernatur repellendus.",live: true, case: false},
        {title: "YIR2025", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Error debitis facere tempora adipisci ab possimus aspernatur repellendus.",live: true, case: true},
        {title: "YAHOO", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Error debitis facere tempora adipisci ab possimus aspernatur repellendus.",live: true, case: false},

    ]

  const [pos, setPos] = useState(0);
  const mover = (val) => {
    setPos(val*23)
  }
  return (
    <div className='mt-32 relative'>
        {products.map((val, index) => <Product key={index} val={val} mover={mover} count={index}/>)}
        <div className='absolute top-0 w-full h-full pointer-events-none'>
          <motion.div 
          initial={{y: pos, x: "-50%"}} 
          animate={{y: pos+`rem`}}
          transition={{ease: [0.76,0,0.24,1], duration: .6}}

          className='window w-[32rem] h-[23rem] bg-white-100 absolute left-[44%] overflow-hidden'>
            <motion.div animate={{y: -pos+`rem`}} transition={{ease: [0.76,0,0.24,1], duration: .5}}  className='w-full h-full bg-sky-100'></motion.div>
            <motion.div animate={{y: -pos+`rem`}} transition={{ease: [0.76,0,0.24,1], duration: .5}} className='w-full h-full bg-sky-300'></motion.div>
            <motion.div animate={{y: -pos+`rem`}} transition={{ease: [0.76,0,0.24,1], duration: .5}} className='w-full h-full bg-sky-500'></motion.div>
            <motion.div animate={{y: -pos+`rem`}} transition={{ease: [0.76,0,0.24,1], duration: .5}} className='w-full h-full bg-sky-600'></motion.div>
          </motion.div>
        </div>
    </div>
  )
}

export default Products
