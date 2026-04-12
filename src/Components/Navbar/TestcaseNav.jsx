import { ChevronRight, SquareCheck, ChevronUp, Scan } from "lucide-react"
import { memo } from "react"

const TestcaseNav=memo(()=> {
  return (
     <div className='bg-white/7 py-2 px-1 flex items-center justify-between'>

        <div>      
       <p className='text-white/70 text-sm font-medium flex items-center gap-1'><SquareCheck className='w-4 text-green-400'/> Testcase 
       <span className="text-xs font-normal text-gray-400 flex items-center"><ChevronRight className="w-4 text-gray-500"/>_Test Result </span></p>
       </div>

        <div className='flex items-center gap-2'>
           <Scan className='w-4 text-white/70 cursor-pointer'/>
           <ChevronUp className='w-4 text-white/70 cursor-pointer'/>
        </div>


    </div>
  )
});

export default TestcaseNav
