'use client'
import React,{useState} from 'react'
import { useListstore } from '@/store/useListstore';
import { stateData } from '@/store/stateData';

function DifficultyDropdown({arr,name}) {
    const {DifficultyDropdownOpen,setDifficultyDropdownOpen}=stateData()
  // const [isOpen, setIsOpen] = useState(false);
   const difficulty = useListstore((state) => state.difficulty);
   const setDifficutty = useListstore((state) => state.setDifficutty);

    const handleSelect = (diff) => {
        setDifficutty(diff);
        setDifficultyDropdownOpen(false);
    };

  return (
         
    <div className="flex flex-col w-22 text-sm relative">
            <button type="button" onClick={() => setDifficultyDropdownOpen(!DifficultyDropdownOpen)}
                className="w-23 text-left px-2 pr-2 py-1 rounded bg-gray-400/40 text-white/58 shadow-sm hover:bg-gray focus:outline-none"
            >
                <span>{difficulty}</span>
                <svg className={`w-3.5 h-5 inline cursor-pointer float-right transition-transform duration-200 ${DifficultyDropdownOpen ? "rotate-0" : "-rotate-90"}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="#6B7280" >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {DifficultyDropdownOpen && (
                <ul className="fixed w-22.5 bg-gray-500/85 border border-gray-300 rounded shadow-md mt-8 py-2">
                    {arr.map((elm) => (
                        <li key={elm} className="px-4 py-2 hover:bg-gray-400/30 hover:text-white cursor-pointer" onClick={() => handleSelect(elm)} >
                            {elm}
                        </li>
                    ))}
                </ul>
            )}
    </div>

  )
}

export default DifficultyDropdown
