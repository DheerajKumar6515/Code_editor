import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function blogNav() {
  return (
    <nav className='w-full xl:w-[80%] m-auto flex items-center justify-between py-3 px-2 '>
             <div className='flex items-center'>
               <Link href="/">
               <Image src="/Logo.png" alt='logo' width={25} height={25}/>
               </Link> 
                 <Link href="/" className='text-sm font-medium font-serif'>CodeRunner</Link>
             </div>
    
             <div className='flex gap-3 text-sm font-serif tracking-wide'>
                <Link href="/blog" className='blognav'>Homepage</Link>
                <Link href="aboutus" className='blognav'>About us</Link>
                <Link href="/features" className='blognav'>Features</Link>
                <Link href="/blog" className='blognav'>Blog</Link>
                <Link href="contactus" className='blognav'>Contact us</Link>
                <Link href="/demo" className='blognav'>Demo</Link>
             </div>
          </nav>
  )
}

export default blogNav
