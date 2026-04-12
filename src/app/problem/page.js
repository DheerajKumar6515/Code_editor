import Homepage from '@/Components/Heropage/Homepage'
import HomeNav from '@/Components/Navbar/HomeNav'
import React from 'react'


function page() {
  return (
    <div className='w-full h-screen bg-black/85'>
     {/* navbar */}
     <HomeNav/>
      {/* homepage */}
      <Homepage/>

    </div>
  )
}

export default page
