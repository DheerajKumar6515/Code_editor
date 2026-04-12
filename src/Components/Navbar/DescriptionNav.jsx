import { BookOpenText, BookText, ClockCheck, FlaskConical } from 'lucide-react'
import React from 'react'

function DescriptionNav() {
  return (
    <div className='flex items-center justify-start gap-2 bg-white/7 py-2 cursor-pointer px-1'>
        <div className='text-white/70 text-sm flex items-center gap-1 font-medium'><BookText className='w-3.5 text-blue-600'/> Description |</div>
        <div className='text-white/70 text-sm flex items-center gap-1'><BookOpenText className='w-3.5 text-orange-300'/> Editorial |</div>
        <div className='text-white/70 text-sm flex items-center gap-1'><FlaskConical className='w-3.5 text-blue-600'/> Solutions |</div>
        <div className='text-white/70 text-sm flex items-center gap-1'><ClockCheck className='w-3.5 text-blue-600'/>  Submissions</div>
      
    </div>
  )
}

export default DescriptionNav
