// import { connection } from '@/lib/redis-worker';

// export default async function handler(req,res) {
//     const {jobId}=req.query;

//     try {
//         const result=await connection.get(`result:${jobId}`);
//     if(!result){
//         return res.status(200).json({ status: 'pending' });
//     }else{
//          return res.status(200).json({status:'completed',result:JSON.parse(result)});
//     }

//    // res.status(200).json({status:'Pending..'});
//     } catch (error) {
//          console.error("checkStatus Error:", error);
//         res.status(500).json({ error: "Failed to checkStatus request" });
//     }
// }