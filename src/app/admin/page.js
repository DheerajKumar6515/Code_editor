"use client"
import Sidebar from '@/Components/AdminComponent/Sidebar'
import Dashboard from '@/Components/AdminComponent/Dashboard'
import User from '@/Components/AdminComponent/User'
import Problems from '@/Components/AdminComponent/Problems'
import Submission from '@/Components/AdminComponent/Submission'
import Contests from '@/Components/AdminComponent/Contests'
import Discussions from '@/Components/AdminComponent/Discussions'
import { problemData } from '@/store/problemData'

function page() {
  const count=problemData((state)=>state.count);

  const tabs=[
    { name:"Dashboard",
      component:Dashboard
    },
    { name:"User",
      component:User
    },
    { name:"Problems",
      component:Problems
    },
    { name:"Submission",
      component:Submission
    },
    { name:"Contests",
      component:Contests
    },
    { name:"Discussions",
      component:Discussions
    },
  ]

  const Activepanel=tabs[count].component;

  return (
    <div className='w-full h-auto min-h-screen bg-[#0B0F19]'>

      <div className='flex '>
      <Sidebar/>
      
       {/* panels */}
       <div className='w-full text-white py-2 px-1 xl:px-3 overflow-hidden'>
         <Activepanel/>
       </div>
         
      </div>
      
    </div>
  )
}

export default page
