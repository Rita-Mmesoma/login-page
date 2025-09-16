import React from 'react'

const Slides = () => {
  return (
    <div className='relative  lg:w-[500px] md:w-full lg:h-[450px] md:h-[400px] flex justify-center items-center '>

      <img src="/image1.jpg" className='lg:w-[25rem] md:w-[20rem] lg:h-[25rem] md:h-[20rem] rounded-[50%] border-8 border-white z-1' />

      <img src="image2.jpg" className='lg:w-[10rem] md:w-[8rem] lg:h-[10rem] md:h-[8rem] rounded-[50%] border-6 border-white z-1 absolute md:right-2 lg:right-0 top-1' /> 

      <img src="image3.jpg" className='lg:w-[15rem] md:w-[12rem] lg:h-[15rem] md:h-[12rem] rounded-[50%] border-8 border-white z-1 absolute right-0 top-50'  /> 
    </div>
  )
}

export default Slides
