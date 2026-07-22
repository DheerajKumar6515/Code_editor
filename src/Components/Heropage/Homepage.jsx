"use client";
import topicsList from '@/topics.json';
import problems from '@/problems.json';
import { Check, ChevronDown, CircuitBoard, ClipboardList, Database, FilePlay, GitFork, Minus, Settings, Shell } from 'lucide-react';
import Link from 'next/link';
import { useState,useEffect } from 'react';
import Dropdown from '../Dropdown/Dropdown';
import DifficultyDropdown from '../Dropdown/Difficultydropdown';
import TopicsDropdown from '../Dropdown/TopicsDropdown';
import LanguagesDropdown from '../Dropdown/LanguagesDropdown';
import { stateData } from '@/store/stateData';


function Homepage() {
  const {hasMounted, setHasMounted,collapse,setCollapse}=stateData()
  //const [hasMounted, setHasMounted] = useState(false)
  //const [isOpen, SetisOpen] = useState(true);
  const Status = ["Todo","Attempted","Solved"];
  const Difficulty = ["Easy","Med","Hard"];
  const Topics = ["Array","String"];
  const Language = ["C++","Java","Python","Javascript","Typescript","C#","C"];        
                     

  useEffect(() => {
    setHasMounted(true)
  }, [])

  if (!hasMounted) return null

  return (
    <div className='pt-3 relative w-full h-auto xl:w-1/2  m-auto'>

      {/* collapse */}
      <div className={`scrollbar w-full ${collapse ? 'h-8 transition-all duration-300' : 'h-76 transition-all duration-300'} px-0.5 md:px-3 py-1 overflow-y-scroll 2xl:overflow-hidden`}>
        {topicsList.map((elm, idx) => (
          <Link href={elm.topic} key={idx} className='text-white/65 group text-sm px-1 hover:text-blue-500'>{elm.topic} <span className='bg-white/10 rounded-full p-0.5 text-xs text-gray-400 group-hover:text-blue-500'>{elm.count}</span></Link>
        ))}
        <ChevronDown onClick={() => setCollapse(!collapse)} className='w-5 cursor-pointer text-gray-400 absolute top-0 right-1 hover:text-white' />
      </div>

      {/* topics */}
      <div className='scrollbar text-white flex overflow-x-scroll gap-2 px-0.5 md:px-3 py-3'>
        <div className=' flex gap-1 capitalize text-sm tracking-wide bg-gray-400/20 p-2 rounded-full group hover:bg-white/75 hover:text-gray-600'><ClipboardList className='w-3.5 md:w-4 text-white/80 group-hover:text-gray-600' />allTopics</div>
        <div className='flex gap-1 capitalize text-sm bg-gray-400/20 p-2 rounded-full group hover:bg-white/75 hover:text-gray-600'><GitFork className='w-4 text-orange-300 ' />  algorithms</div>
        <div className='flex gap-1 capitalize text-sm bg-gray-400/20 p-2 rounded-full group hover:bg-white/75 hover:text-gray-600'><Database className='w-4 text-blue-600' />  database</div>
        <div className='flex gap-1 capitalize text-sm bg-gray-400/20 p-2 rounded-full group hover:bg-white/75 hover:text-gray-600'><Shell className='w-4 text-green-500' />  shell</div>
        <div className='flex gap-1 capitalize text-sm bg-gray-400/20 p-2 rounded-full group hover:bg-white/75 hover:text-gray-600'><CircuitBoard className='w-4 text-purple-700' />  concurrency</div>
      </div>

      {/* filter topics */}
      <div className='scrollbar px-0.5 md:px-3 py-1 flex gap-3 overflow-x-scroll'>
        <Dropdown arr={Status} />
        <DifficultyDropdown arr={Difficulty} />
        <TopicsDropdown arr={Topics} />
        <LanguagesDropdown arr={Language} />
        {/* search bar */}
        <div className="flex items-center border pl-3 gap-2 bg-gray-400/40 w-58 h-7.5 rounded-md max-w-md">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 30 30" fill="#6B7280">
            <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8" />
          </svg>
          <input type="text" placeholder="Search questions" className="w-full h-full outline-none text-gray-500 placeholder-gray-500 text-sm" />
        </div>

        {/* setting section */}
        <div className='bg-gray-400/40 px-2 flex items-center cursor-pointer rounded h-7'>
          <Settings className='w-4 text-white/70' />
        </div>

        {/* table section */}

      </div>

      {/* questions table */}
      <div className='px-0.5 md:px-3 pt-1'>
        <table className="table-auto text-white w-full text-left">
          <thead >
            <tr className='h-8.5'>
              <th className='text-xs font-normal text-white/60'>Status</th>
              <th className='text-xs font-normal text-white/60'>Title</th>
              <th className='text-xs font-normal text-white/60'>Solution</th>
              <th className='text-xs font-normal text-white/60'>Acceptance</th>
              <th className='text-xs font-normal text-white/60'>Difficulty</th>
              <th className='text-xs font-normal text-white/60'>Frequency</th>
            </tr>
          </thead>
          <tbody className=''>
            {problems.map((problem,indx)=>(
               <tr key={problem.id} className='h-8'>
              <td title='solved'>
              {problem.status === "solved" ? <Check className='w-4 text-green-500'/> : <Minus className='w-4 text-gray-500'/> }
              </td>
              <td className='text-sm text-white/80 font-medium cursor-pointer hover:text-white/60'>
              <Link href={`/problem/${problem.id}`}>{indx+1}. {problem.title}</Link>
              </td>
              <td className=''> <FilePlay className='w-4 text-blue-500 cursor-pointer'/> </td>
              <td className='text-xs text-white/60'>{problem.acceptance}</td>
              <td className={` ${problem.difficulty === 'Easy' ? 'text-emerald-400':`${problem.difficulty === 'Medium' ? 'text-orange-300':'text-red-400'}`} text-xs capitalize`}>{problem.difficulty}</td>
              <td className={`${problem.frequency === 'Easy' ? 'text-emerald-400':`${problem.frequency === 'Medium' ? 'text-orange-300':'text-red-400'}`} text-xs`}>{problem.frequency}</td>
            </tr>
            ))}
                       
          </tbody>
        </table>
      </div>



    </div>
  )
}

export default Homepage
