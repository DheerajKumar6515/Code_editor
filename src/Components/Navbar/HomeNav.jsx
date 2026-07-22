"use client"
import { signOut } from 'next-auth/react'
import { Bell, PanelLeftClose } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { toast } from 'react-toastify'

function HomeNav() {
  return (
    <div className='flex items-center justify-between px-12 py-1 border-3 '>
       
       {/* for link */}
       <div className='flex items-center gap-3'>
          <Link href="/">
           <Image src="/Logo.png" alt='logo'  width={25} height={25} />
          </Link>

           <ul className='flex gap-6'>
              <Link href="/explore" className='text-white/70'>Explore</Link>
              <Link href="/problem" className='text-white/70'>Problems</Link>
              <Link href="/contest" className='text-white/70'>Contest</Link>
              <Link href="/discuss" className='text-white/70'>Discuss</Link>
              <Link href="/interview" className='text-white/70'>Interview</Link>
              <Link href="/store" className='text-white/70'>Store</Link>
              {/* <Link href="/admin" className='text-white/70'>Admin</Link> */}
           </ul>
       </div>

       {/* for icons */}
       <div className=' flex items-center gap-3'>
        <div
        onClick={()=>
        signOut({callbackUrl:"/"})
        } className='relative group'>
         <PanelLeftClose className='text-white w-5 cursor-pointer'/> 
         <span className="absolute top-6 -left-3 text-xs bg-gray-700 p-1 rounded scale-0 group-hover:scale-100 cursor-pointer transition-all duration-300 text-white/70">Logout</span>       
        </div>

        <div className='relative group'>
         <Bell className='text-white w-5 cursor-pointer'/>
          <span className="absolute top-6 -left-6 text-xs bg-gray-700 p-1 rounded scale-0 group-hover:scale-100 cursor-pointer transition-all duration-300 text-white/70">Notification</span>
        </div>
       </div>

    </div>
  )
}

export default HomeNav
