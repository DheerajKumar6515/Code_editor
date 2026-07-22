'use client';
import Problems from '@/problems.json'; 
import React,{memo, useState} from 'react'
import DescriptionNav from '../Navbar/DescriptionNav'
import { ChevronLeft, Lightbulb, Lock, PcCase,Dot, icons, LockIcon, LightbulbIcon, ListTree, MessageCircle } from 'lucide-react'
import { stateData } from '@/store/stateData';


const Description=memo(({params})=> {
  let id=params.id;
  const {openIndex, setOpenIndex,problemId}=stateData()
 // let id=problemId;
   //const [openIndex, setOpenIndex] = useState(null);
   
    const faqsData = [
        {
            icon:<PcCase className='w-4'/>,
            question: 'Topics',
            answer: 'Built with speed — minimal load times and optimized rendering.'
        },
        {
            icon:<LockIcon className='w-4 text-orange-300'/>,
            question: 'Companies',
            answer: 'Easily adjust styles, structure, and behavior to match your project needs.'
        },{
            icon:<LightbulbIcon className='w-4'/> ,
            question: 'Hint 1',
            answer: 'Every component are responsive by default — no extra CSS required.'
        },
        {  
            icon:<LightbulbIcon className='w-4'/> ,
            question: 'Hint 2',
            answer: 'Built using Tailwind utility classes — no extra CSS or frameworks required.'
        },
        {
            icon:<LightbulbIcon className='w-4'/> ,
            question: 'Hint 3',
            answer: 'All components come ready with light and dark theme support out of the box.'
        },
        {   
            icon:<ListTree className='w-4'/>,
            question: 'Similar Questions',
            answer: 'All components come ready with light and dark theme support out of the box.'
        },
        {
            icon:<MessageCircle className='w-4'/>,
            question: 'Discussion (1.9K)',
            answer: 'All components come ready with light and dark theme support out of the box.'
        },
    ]


  return (
    <div>
      <DescriptionNav/>
      <div className='h-full px-2'>

        {Problems.filter((elm)=> elm.id == id)
        .map((prob)=>(
          
           <div key={prob.id}>
               {/* problem title */}
        <h1 className='text-white text-xl font-semibold py-3'>{prob.id}. {prob.title}</h1>
         {/* for difficulty */}
         <div className='flex items-center gap-2'>
            <span className='text-green-300 text-xs bg-white/10 px-2 py-1 rounded-full'>{prob.difficulty}</span>
            <span className='text-white/85 text-xs flex items-center gap-0.5 bg-white/10 px-2 rounded-full'><PcCase className='w-3.5'/> Topics</span>
            <span className='text-xs text-orange-300 flex items-center gap-0.5 bg-white/10 px-2 rounded-full'><Lock className='w-3.5'/> Companies</span>
            <span className='text-xs text-white flex items-center gap-0.5 bg-white/10 px-2  rounded-full'><Lightbulb className='w-3.5'/> Hint</span>
         </div>
         {/* Question */}
         <div>
           <p className='text-white py-5 text-sm tracking-wide leading-8'>{prob.question}</p>
         </div>
         {/* Examples */}
            {prob?.examples.map((ex, indx)=>(             
              <div key={indx} className='py-3'> 
            <h2 className='boldText pb-2'>Example {indx+1}:</h2>
            <p className='quespara'>
              <span className='boldText'>Input:</span>{ex.input} </p>
            <p className='quespara'>
              <span className='boldText'>Output:</span>{ex.output}</p>
            <p className='quespara'>
              <span className='boldText'>Explanation:</span> {ex.explanation}</p> 
          </div>
            ))}
                     
          {/* for constraints */}
           <div className='flex flex-col gap-3 mt-8'>
             <h2 className='boldText'>constraints:</h2>

               {prob.constraints.map((con,idx)=>(
                  <div key={idx} className='flex items-center '>
                <span className='w-8 text-white'><Dot/></span>
                <p className='text-white/78 bg-white/4 rounded-lg border border-gray-600 px-1 text-xs flex items-center tracking-wide '>{con}</p>
                </div>
               ))}
              
              <div className='flex items-center'>
                <span className='w-8 text-white'><Dot/></span>
                <p className='text-white text-sm font-bold'>Only one valid answer exists.</p>
              </div>
                           
           </div>
           </div>
        ))}

        

           {/* for hints */}
          <div className='flex flex-col items-start text-center text-slate-800 '>
                
                <div className='w-full mt-10 flex flex-col gap-4 items-start text-left'>
                    {faqsData.map((faq, index) => (
                        <div key={index} className='flex flex-col items-start w-full'>
                            <div className='flex items-center justify-between w-full cursor-pointer border-b border-gray-700 py-2.5 px-2' onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                                <h2 className='text-sm text-white/90 flex gap-1'><span>{faq.icon}</span> {faq.question}</h2>
                                <svg xmlns="http://www.w3.org/2000/svg"  width="24" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-chevron-down-icon lucide-chevron-down text-white ${openIndex === index ? "rotate-180" : ""} transition-all duration-500 ease-in-out`}><path d="m6 9 6 6 6-6"/></svg>

                            </div>
                            <p className={`text-sm text-slate-500 px-4 transition-all duration-500 ease-in-out ${openIndex === index ? "opacity-100 max-h-75 translate-y-0 pt-4" : "opacity-0 max-h-0 -translate-y-2"}`} >
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>
          </div>


      </div>
    </div>
  )
});

export default Description
