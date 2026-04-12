import { BugOff, ChevronLeft, ChevronRight, CircleUserRound, CloudUpload, Flame, Handshake, HandshakeIcon, Play, Settings, Shuffle } from 'lucide-react'
import Image from 'next/image'
import React, { memo, useCallback,useState } from 'react'
import Stopwatch from '../Stopwatch/Stopwatch'
import Link from 'next/link'
import { problemData } from '@/store/problemData'

const ProblemListNav=memo(({ showValue, toggleCollab, isCollabActive,Setcount})=> {
  const loading = problemData(state => state.loading);
  const Setloading = problemData(state => state.Setloading);

  const handleRunClick=useCallback(()=>{
    showValue();
    Setloading(true);
  },[showValue,Setloading])

  const increment=()=>{
    Setcount(prev=>prev+1);
  }

  const decrement=()=>{
    Setcount(prev=>prev-1);
  }

  return (
    <div className='flex items-center py-2 justify-between text-white bg-black'>

      <div className='flex items-center px-1 gap-3'>
        <Link href="/">
          <Image src="/Logo.png" alt='logo' width={25} height={25} />
        </Link>
        <p className='flex text-sm font-medium text-white/85'>Problem List <span><ChevronLeft onClick={decrement} className='w-5 text-gray-400 cursor-pointer' /></span> <span><ChevronRight onClick={increment} className='w-5 text-gray-400 cursor-pointer' /></span></p>
        <span><Shuffle className='w-4 text-gray-400' /></span>
      </div>

      <div className='flex items-center gap-1 relative'>
        <span><BugOff className='w-7 h-7.5 rounded text-orange-300 bg-white/18 px-1 py-1 cursor-pointer' /></span>

        <span className='group'
          onClick={handleRunClick}>
          {loading ?
            <div className="animate-spin inline-block size-5 border-3 border-blue-500 border-t-transparent rounded-[999px] text-primary" role="status" aria-label="loading">
              <span className="sr-only">Loading...</span>
            </div> :
            <Play className='w-7 h-7.5 rounded text-gray-400 bg-white/18 px-1 py-1 cursor-pointer hover:text-white ' />}

          <span className='text-xs bg-gray-500 absolute right-25 top-10 p-1 rounded-md font-medium scale-0 group-hover:scale-100'>RUN</span>
        </span>

        <div className='flex items-center gap-1.5 bg-white/18 px-2 py-1 rounded'>
          <span><CloudUpload className='w-5 text-green-500' /></span>
          <p onClick={() => showValue()} className='text-green-500 font-medium cursor-pointer hover:text-green-400'>Submit</p>
        </div>
      </div>

      <div className='flex items-center gap-2 px-1 relative'>
        <span className='cursor-pointer'><Settings className='w-5 text-gray-400' /></span>
        <span className='flex text-gray-400 w-8'><Flame /> 0</span>
        <Stopwatch />
        <span onClick={toggleCollab} className='cursor-pointer group'> <HandshakeIcon className='w-6 text-gray-400' />
          <span className='text-xs bg-gray-500 absolute right-25 top-10 p-1 rounded-md font-medium scale-0 group-hover:scale-100'>start/end Collab</span>
        </span>

        <span><CircleUserRound className='w-7 h-8 px-1 py-1 text-gray-400 bg-white/18 rounded cursor-pointer' /></span>
        <span className='text-orange-300 capitalize font-medium bg-orange-200/25 rounded px-2 py-1 cursor-pointer'>premium</span>
      </div>


    </div>
  )
});

export default ProblemListNav
