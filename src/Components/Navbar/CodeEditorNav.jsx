import { ChevronUp, CodeXml, Scan } from 'lucide-react'
import React, { memo } from 'react'

const CodeEditorNav=memo(()=> {
  return (
    <div className='bg-white/7 py-2 px-2 flex items-center justify-between'>
       <p className='text-white/70 text-sm font-medium flex items-center gap-1'><CodeXml className='w-5 text-green-400'/> Code</p>

       <div className='flex items-center gap-2'>
          <Scan className='w-4 text-white/70 cursor-pointer'/>
          <ChevronUp className='w-4 text-white/70 cursor-pointer'/>
       </div>
    </div>
  )
});

export default CodeEditorNav
