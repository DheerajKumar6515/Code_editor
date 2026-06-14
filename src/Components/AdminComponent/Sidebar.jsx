"use client"
import { problemData } from '@/store/problemData'
import { BookCheck, BookOpenText, BookText, Briefcase, ChartBarIncreasing, ChartNoAxesCombined, ChevronDown, HandHelping, Handshake, LayoutDashboard, MessageSquare, Settings, Tag, User } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

function Sidebar() {
    const Setcount=problemData((state)=>state.Setcount);
   
  const panelSections=[
    {
        icon: <LayoutDashboard className='w-4.5'/>,
        name:"dashboard"
    },
    {
        icon: <User className='w-5'/>,
        name:"user"
    },
    {
        icon: <BookText className='w-5'/>,
        name:"problems"
    },
    {
        icon: <BookCheck className='w-5'/>,
        name:"submissions"
    },
    {
        icon: <Handshake className='w-5'/>,
        name:"contests"
    },
    {
        icon: <MessageSquare className='w-5'/>,
        name:"discussions"
    },
    // {
    //     icon: <BookOpenText className='w-5'/>,
    //     name:"Editorials"
    // },
    // {
    //     icon: <Tag className='w-5'/>,
    //     name:"Tags"
    // },
    // {
    //     icon: <Briefcase className='w-5'/>,
    //     name:"companies"
    // },
    // {
    //     icon: <ChartBarIncreasing className='w-5'/>,
    //     name:"reports"
    // },
    // {
    //     icon: <ChartNoAxesCombined className='w-5'/>,
    //     name:"analytics"
    // },
    // {
    //     icon: <Settings className='w-5'/>,
    //     name:"settings"
    // },
    // {
    //     icon: <BookText className='w-5'/>,
    //     name:"system logs"
    // },
  ]

  return (
    <div className=' xl:w-50 min-h-screen flex flex-col justify-between bg-[#111827] px-1 xl:p-4'>

     <div className=''>
 
     {/*logo */}
     <div className='flex items-center gap-1 mt-4.5 xl:mt-0'>
        <Image src="/Logo.png" alt='logo' width={22} height={22}/>
        <h1 className='text-[#E5E7EB] text-xs font-medium tracking-wide hidden xl:block'>CoderRank</h1>
     </div>

     {/* title */}
     <p className='text-gray-500 text-[10px] mt-6 font-medium uppercase hidden xl:block'>admin panel</p>

    {/* panels */}
    <div className='mt-2.5'>
        {panelSections.map((panel,idx)=>(
            <div key={idx} onClick={()=>Setcount(idx)} className='flex items-center gap-2 px-1 py-1 rounded-md mb-0.5 group hover:bg-purple-500/10 cursor-pointer'>
                <span className='text-[#9CA3AF] group-hover:text-[#8B5CF6]'>{panel.icon}</span>
                <p className='text-[#9CA3AF] group-hover:text-[#8B5CF6] capitalize text-xs font-medium hidden xl:block'>{panel.name}</p>
            </div>
        ))}
    </div>

    </div>

    {/* help suggestionBox */}
    <div className='mt-5 hidden xl:block'>
        <div className='border border-gray-700 rounded-md flex items-center gap-2 justify-center p-3 cursor-pointer mb-3'>
            <span><HandHelping className='w-6 text-[#8B5CF6]'/></span>
            <div>
                <p className='text-white text-xs font-medium '>Need Help?</p>
                <p className='text-[#8B5CF6] text-xs'>view documentation</p>
            </div>
        </div>

        <div className='border border-gray-700 rounded-md flex items-center gap-2 justify-center p-3 cursor-pointer'>
            <p className='flex items-center justify-center text-white text-lg bg-[#8B5CF6] rounded-full w-9 h-9 font-medium'>A</p>
            <div className='flex items-center gap-3'>
                <p className='text-white text-xs font-medium'>Admin <br/> <span className='font-light text-gray-400 text-xs'>Super Admin</span></p>
                 <span><ChevronDown className='text-white w-4'/></span>
            </div>
        </div>

    </div>

    </div>
  )
}

export default Sidebar
