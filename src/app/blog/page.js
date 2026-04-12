import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function page() {
  return (
    
    <div className='w-full h-screen border-8 border-gray-400 rounded overflow-hidden'>
     {/* blog Navbar */}
      <nav className='w-full xl:w-[80%] m-auto flex items-center justify-between py-3 border-b'>
         <div className='flex items-center'>
           <Link href="/">
           <Image src="/Logo.png" alt='logo' width={25} height={25}/>
           </Link> 
             <h1 className='text-sm font-medium font-serif'>CodeRunner</h1>
         </div>

         <div className='flex gap-3 text-sm font-serif tracking-wide'>
            <Link href="#" className='blognav'>Homepage</Link>
            <Link href="#" className='blognav'>About us</Link>
            <Link href="#" className='blognav'>Features</Link>
            <Link href="#" className='blognav'>Blog</Link>
            <Link href="#" className='blognav'>Contact us</Link>
            <Link href="#" className='blognav'>Demo</Link>
         </div>
      </nav>
 
    {/* content section */}
    <div className='w-full xl:w-[80%] m-auto pt-5'>

      <div className='flex items-center gap-4'>
        <div className='border relative w-[60%] h-80 rounded-lg overflow-hidden'>
          <Image className="w-full h-full object-cover bg-center" src="/nature.jpeg" alt="blogimg" width={100} height={100}/>
          <div className="w-full h-20 pl-5 pr-76 backdrop-blur-xs absolute bottom-0">
             <h1 className='text-white font-bold font-sans text-lg'>Unlocking Bussiness Efficiency with Saas Solution</h1>
          </div>
        </div>
        <div className='border w-[40%] h-80 rounded-lg'>2</div>
      </div>


    </div>



    </div>
  )
}

export default page
