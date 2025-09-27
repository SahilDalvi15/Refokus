import React, { useState } from "react";
import { motion,useMotionValueEvent, useScroll } from "framer-motion";

function Work() {
  const [images, setImages] =useState( [
    {
      url: "https://plus.unsplash.com/premium_photo-1674761263657-98e18717f7d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8",
      top: "50%",
      left: "50%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1607419726991-5fc7e74cda67?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y3liZXJwdW5rfGVufDB8fDB8fHww",
      top: "56%",
      left: "44%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1580428180098-24b353d7e9d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGN5YmVycHVua3xlbnwwfHwwfHx8MA%3D%3D",
      top: "45%",
      left: "56%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNvbXB1dGVyc3xlbnwwfHwwfHx8MA%3D%3D",
      top: "60%",
      left: "53%",
      isActive: false,
    },
    {
      url: "https://plus.unsplash.com/premium_photo-1678112179594-e24e588ee410?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNvbXB1dGVyc3xlbnwwfHwwfHx8MA%3D%3D",
      top: "43%",
      left: "40%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1627281796892-39e266ee50be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fGNvbXB1dGVyc3xlbnwwfHwwfHx8MA%3D%3D",
      top: "65%",
      left: "55%",
      isActive: false,
    },
  ])

  const { scrollYProgress} = useScroll();

  scrollYProgress.on("change", (data) => {
    function imagesShow(arr){
      setImages(prev => (
        prev.map((item,index) => (
          arr.indexOf(index) === -1 ? ({...item, isActive: false}): {...item, isActive: true}
        ))
      ))
    }

    switch(Math.floor(data*100)){
      case 0:
        imagesShow([]);
        break;
      case 1:
        imagesShow([0]);
        break;
      case 2:
        imagesShow([0,1]);
        break;
      case 3:
        imagesShow([0,1,2]);
        break;
      case 4:
        imagesShow([0,1,2,3]);
        break;
    
      case 6:
        imagesShow([0,1,2,3,4]);
        break;
    
      case 8:
        imagesShow([0,1,2,3,4,5]);
        break;
    }
  })
  
  return (
    <div className="w-full mt-10">
      <div className="relative max-w-screen-xl mx-auto text-center">
        <h1 className="text-[30vw] leading-none font-medium select-none tracking-tight">
          work
        </h1>
        <div className="absolute top-0 w-full h-full">
          {images.map(
            (elem, index) =>
              elem.isActive && (
                <img
                  className="absolute w-60 rounded-lg -translate-x-[50%] -translate-y-[50%]"
                  src={elem.url}
                  style={{ top: elem.top, left: elem.left }}
                  alt=""
                />
              )
          )}
        </div>
      </div>
    </div>
  );
}

export default Work;
