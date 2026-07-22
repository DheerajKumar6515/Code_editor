"use client";
import React, { useState,useEffect, memo } from 'react'
import { problemData } from '@/store/problemData';
import Problems from "@/problems.json";
import { FileSearchCorner } from 'lucide-react';
import { stateData } from '@/store/stateData';


const TestCaseQues=memo(({ params, editorRef })=> {
    const {Loading,count,SetLoading,Setcount,problemId}=stateData()
    const result = problemData(state => state.result);
    const prob = Problems.find(q => q.id == params.id)?.examples || [];
    const [testCase, setTestCase] = useState([...prob]);
    // const [count, Setcount] = useState(0);
    //const [Loading, SetLoading] = useState(false);

    let data;
    if (typeof result === 'string') {
        data = JSON.parse(result);
    } else {
        data = []
    }

   
    const generateTestcase = async () => {
       
        const ques = Problems.filter((prob) => prob.id == params.id).map((titl) => titl.title);
        SetLoading(true);
        try {
            const res = await fetch('/api/ai/testcase', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    problemStatement: ques,
                    currentCode: editorRef.current.getValue()
                })
            })

            const data = await res.json();
            setTestCase(prev=>[...prev,...data]);
            SetLoading(false);
        } catch (error) {
            console.error("Could not get edge case.")
        }
    }

   return (
        <div className='px-4 py-3'>
            {/* different cases */}
            <div className='flex items-center relative gap-3 font-medium'>
                {testCase.map((elm, indx) => (
                    <p key={indx} onClick={() => { Setcount(indx) }} className='text-sm text-white/73 bg-white/9 px-2 py-1 cursor-pointer rounded-lg'>Case {indx + 1}</p>
                ))}

                <div onClick={generateTestcase} className='absolute right-0 group cursor-pointer'>
                    <FileSearchCorner className='w-4 text-white/50' />
                    <span className='absolute scale-0 top-8 -left-20 text-xs bg-neutral-600 p-1 rounded text-white/50 group-hover:scale-100'>Generate_Testcase</span>
                </div>

            </div>

            {/* for array */}
            <div className='flex flex-col gap-1.5 py-2'>
                <p className='text-xs text-white/50'>nums =</p>
                <p className='text-white/80 text-sm tracking-wider font-medium bg-white/10 py-2 px-3 rounded-lg'>{testCase[count].input}</p>
            </div>

            <div className='flex flex-col gap-1.5 py-2'>
                <p className='text-xs text-white/50'>target = </p>
                <p className='text-white/80 text-sm tracking-wider font-medium bg-white/10 py-2 px-3 rounded-lg'>{testCase[count].target}</p>
            </div>


            {/* output */}
            {/* Expected */}

            {data && data[count] && (
                <>
                    {data[count].output && (
                        <div className='flex flex-col gap-1.5 py-2 '>
                            <p className='text-xs text-white/50'>output =</p>
                            <p className={` ${data[count].expected == data[count].output ? "text-white/80" : "text-red-500"} text-sm tracking-wider font-medium bg-white/10 py-2 px-3 rounded-lg`}>
                                {data[count].output}
                            </p>
                        </div>
                    )}

                    {data[count].expected && (
                        <div className='flex flex-col gap-1.5 py-2 '>
                            <p className='text-xs text-white/50'>Expected =</p>
                            <p className='text-white/80 text-sm tracking-wider font-medium bg-white/10 py-2 px-3 rounded-lg'>
                                {data[count].expected}
                            </p>
                        </div>
                    )}
                </>
            )}

        </div>
    )
});

export default TestCaseQues

