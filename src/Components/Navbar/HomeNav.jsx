import { Bell, PanelLeftClose } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function HomeNav() {
  return (
    <div className='flex items-center justify-between px-12 py-1 border-3 overflow-hidden'>
       
       {/* for link */}
       <div className='flex items-center gap-3'>
           <Image src="/Logo.png" alt='logo'  width={25} height={25} />

           <ul className='flex gap-6'>
              <Link href="/explore" className='text-white/70'>Explore</Link>
              <Link href="/problems" className='text-white/70'>Problems</Link>
              <Link href="/contest" className='text-white/70'>Contest</Link>
              <Link href="/discuss" className='text-white/70'>Discuss</Link>
              <Link href="/interview" className='text-white/70'>Interview</Link>
              <Link href="/store" className='text-white/70'>Store</Link>
              <Link href="/admin" className='text-white/70'>Admin</Link>
           </ul>
       </div>

       {/* for icons */}
       <div className='flex items-center gap-3'>
         <PanelLeftClose className='text-white w-5 cursor-pointer'/>
         <Bell className='text-white w-5 cursor-pointer'/>
       </div>

    </div>
  )
}

export default HomeNav
