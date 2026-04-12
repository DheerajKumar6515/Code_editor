import { ChevronLeft,ChevronRight } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import Login from '../Login/Login'

function Heropage() {
  return (
    <>
      {/* Login page */}
       {/* <Login/> */}

    <div className='w-full h-[93%] xl:h-auto flex items-center'>

         {/* text div */}
        <div className='xl:w-1/2 p-6 text-white md:pl-17 md:pt-24 xl:pl-0 xl:ml-32 xl:pt-32 2xl:ml-46'>
          
              <span className='w-29 text-white text-[9px] flex items-center font-normal border md:w-56 md:text-sm xl:w-32 xl:text-[9px] xl:px-1.5 text-center rounded-full 2xl:mb-0'><ChevronLeft className='w-3 md:w-10 xl:w-3 font-normal'/>Write your ideas down<ChevronRight className='w-3 md:w-10 xl:w-3 font-normal'/></span>
           
            {/* text message */}
             <h1 className='text-5xl md:text-8xl md:leading-28 xl:text-7xl py-2 font-medium leading-13 xl:leading-19 capitalize xl:text-transparent text-white/90 lg:pr-36 xl:pr-16 xl:bg-linear-to-r from-white to-blue-800 bg-clip-text'>Turn ideas into code, at the speed of thought</h1>
             {/* short message */}
             <div>
                <span className='w-34 text-white text-[9px] flex items-center font-normal border md:w-63 xl:w-36 xl:mt-1 xl:text-[9px] xl:px-1 text-center rounded-full mt-3 md:text-sm 2xl:mt-3'><ChevronLeft className='w-3 md:w-10 xl:w-3 2xl:w-3 font-normal'/>/Publish when you're ready<ChevronRight className='w-3 md:w-10 xl:w-3 2xl:w-3 font-normal'/></span>
             </div>

             {/*some paragraph */}
             <div className='py-4 font-sans font-light '>
             <p className='text-white/80 md:text-xl lg:text-2xl xl:text-sm xl:tracking-wide'>Our platform translate your ideas into clean, scalable code.</p>
             <p className='text-white/80 md:text-xl lg:text-2xl xl:text-sm xl:tracking-wide'>So you can focus on solving problems, not building from scratch.</p>
             </div>
        </div>

        {/* images div */}
        <div className='w-1/2 hidden xl:block'>
        <div className='xl:pt-28 2xl:pt-20'>
         <Image src='/editor1.jpg' className='rounded-xl xl:w-116' width={500} height={500} alt='hero image'/>
        </div>
        </div>
      
    </div>
    </>
  )
}

export default Heropage
