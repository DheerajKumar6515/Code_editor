"use client";
import React,{useState,memo} from 'react'
import { Bookmark,Braces, ListMinus, Maximize2, RotateCcw } from 'lucide-react'
import { useListstore } from '@/store/useListstore';
import { stateData } from '@/store/stateData';

const CoderEditorNav1=memo(()=> {
    const languages=["C++","Java","Python","JavaScript","TypeScript","C#","C"]
    const lang = useListstore((state) => state.language);
    const setLanguage = useListstore((state) => state.setLanguage);
    const {Setsize,selectLangdropdown,SetselectLangdropdown}=stateData()
   // const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (elm) => {
        setLanguage(elm);
        SetselectLangdropdown(false);
    };
  return (
    <div className='flex items-center justify-between bg-white/5 px-2 py-1'>
      {/* dropdown */}
       <div>
           <div className="flex flex-col w-22 text-sm relative">
            <button type="button" onClick={() => SetselectLangdropdown(!selectLangdropdown)}
                className="w-24 text-left px-2 pr-2 py-1 rounded bg-gray-400/40 text-white/58 shadow-sm hover:bg-gray focus:outline-none"
            >
                <span>{lang}</span>
                <svg className={`w-3.5 h-5 inline cursor-pointer float-right transition-transform duration-200 ${selectLangdropdown ? "rotate-0" : "-rotate-90"}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="#6B7280" >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {selectLangdropdown && (
                <ul className="w-full absolute z-50 top-7 bg-white/25 border border-gray-300 rounded shadow-md mt-1 py-2">
                    {languages.map((elm) => (
                        <li key={elm} className="px-4 py-2 hover:bg-gray-400/30 hover:text-white cursor-pointer" onClick={() => handleSelect(elm)} >
                            {elm}
                        </li>
                    ))}
                </ul>
            )}
          </div>
       </div>

        <div className='flex items-center gap-3'>
            {/* <ListMinus className='w-4 text-white/70 cursor-pointer'/> */}
            <div>
                <span>
                <input onChange={(e)=>Setsize(e.target.value)} className='w-10 bg-gray-400/40 rounded text-sm px-1 font-mono placeholder:text-white/60' type="number" placeholder='12' />
             </span>

            </div>
             
            <Bookmark className='w-4 text-white/70 cursor-pointer'/>
            <Braces className='w-4 text-white/70 cursor-pointer'/>
            <RotateCcw className='w-4 text-white/70 cursor-pointer'/>
            <Maximize2 className='w-4 text-white/70 cursor-pointer'/>
        </div>
    </div>
  )
});

export default CoderEditorNav1
