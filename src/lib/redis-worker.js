// import { Queue, Worker } from "bullmq";
// import {Redis} from 'ioredis';
// //import { GoogleGenAI } from "@google/genai";


// const Redis_Url=process.env.REDIS_URL || 'redis://127.0.0.1:6379';
// //const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// //const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
// //redis connection
// export const connection=new Redis(Redis_Url,{
//     maxRetriesPerRequest:null
// })

// //creating Queue
// export const submissionQueue=new Queue('submission',{connection});



// if(!global.wokerInstance){

//     global.wokerInstance=new Worker('submission',async(job)=>{
//         const {userCode,testCase}=job.data;
//         console.log(`Processing Job: ${job.id}`);

//         // const prompt = `Act as a code judge. I will provide a function and multiple test cases.
//         // Return ONLY a JSON array indicating if each test case passed.

//         // User Code: ${userCode}
//         // Test Cases: ${JSON.stringify(testCase)}

//         // Response format: [{"output": "...", "expected": "..."}]`;

//         try {
//         //      const result=await ai.models.generateContent({
//         //   model: "gemini-2.5-flash",
//         //   contents: prompt,
//         // });

//         // const text = result.text.replace(/```json|```/g, "").trim();
//         // //set result in redis for 10 min
//         // await connection.set(`result:${job.id}`,text,'EX',600);

//         await connection.set(`result:${job.id}`,{testCase},'Ex',600)
//         console.log(`Job ${job.id} completed!`);
//         } catch (error) {
//             console.error(`❌ Worker Error for Job ${job.id}:`, error);
//         }
//     },{
//         connection,
//         limiter:{max:5,duration:1000}
//     })
// }