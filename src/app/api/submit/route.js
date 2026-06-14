// import { submissionQueue } from "@/lib/redis-worker";


// export default async function handler(req,res) {
//     // if (req.method !== 'POST') {
//     //     return res.status(405).json({ message: "Method not allowed" });
//     // }
    
//     const {userCode,activeProblem}=req.body;
//     if (!userCode) {
//         return res.status(400).json({ error: "No code provided" });
//     }
   
//     try {
//         const job=await submissionQueue.add('executeCode',{
//         userCode,
//         testCase:activeProblem.testcases,
//     });

//       res.status(202).json({jobId:job.id});
//     } catch (error) {
//         console.error("Queue Error:", error);
//         res.status(500).json({ error: "Failed to queue the request" });
//     }
// }