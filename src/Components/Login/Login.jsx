'use client'
import { CircleX } from 'lucide-react'
import React,{useState} from 'react'
import { toast } from 'react-toastify'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/router'
import { tryCatch } from 'bullmq'


function Login({SetisOpen}) {

    const [state, setState] = useState("login")
    const router=useRouter();

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    //for SignUp function
    const handleSubmit =async (e) => {
        e.preventDefault()

        const res=await fetch('/api/signup',{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(formData)
        })

        const data=await res.json();
        if(res.ok){
            toast.success('Signup successful');

            setFormData({
             username:"",
             email:"",
             password:""
            });
        }else{
            toast.error(data.message);
        }


    }

    //for Login function
    const handleLogin=async(e)=>{
        e.preventDefault()
         const {email,password}=formData;
        try {
             const res=await signIn("credentials",{
            email,
            password,
            redirect:false
        });
        if(res.error){
            toast.error(res.error)
        }else{
            router.push("/")
            toast.success("login successful")
        }
        } catch (err) {
            toast.error("Something went wrong. Please try again.")
        }
    }

  return (
    <div className='bg-black/80 w-full h-screen absolute flex items-center justify-center'>

       {/* prebuiltUI container */}
             <form
                // onSubmit={handleSubmit}
                method='POST'
                className="w-full sm:w-87.5 text-center bg-white/6 border border-white/10 rounded-2xl px-8 relative">
                    <CircleX onClick={()=>{SetisOpen(false)}} className='w-4.5 text-white/30 absolute top-2 right-2 cursor-pointer'/>
                <h1 className="text-white text-3xl mt-10 font-medium">
                    {state === "login" ? "Login" : "Sign up"}
                </h1>

                <p className="text-gray-400 text-sm mt-2">Please sign in to continue</p>

                {state !== "login" && (
                    <div className="flex items-center mt-6 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white/60" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <circle cx="12" cy="8" r="5" /> <path d="M20 21a8 8 0 0 0-16 0" /> </svg>
                        <input type="text" name="username" placeholder="Name" className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none " value={formData.username} onChange={handleChange} required />
                    </div>
                )}

                <div className="flex items-center w-full mt-4 bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white/75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" /> </svg>
                    <input type="email" name="email" placeholder="Email id" className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none " value={formData.email} onChange={handleChange} required />
                </div>

                <div className=" flex items-center mt-4 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white/75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" /> </svg>
                    <input type="password" name="password" placeholder="Password" className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none" value={formData.password} onChange={handleChange} required />
                </div>

                <div className="mt-4 text-left">
                    <button className="text-sm text-indigo-400 hover:underline">
                        Forget password?
                    </button>
                </div>

                <button type="submit" className="mt-2 w-full h-11 rounded-full text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer" >
                    {state === "login" ? <span onClick={handleLogin}>Login</span> : <span onClick={handleSubmit}>Sign up</span>}
                </button>

                <p onClick={() => setState(prev => prev === "login" ? "register" : "login")} className="text-gray-400 text-sm mt-3 mb-11 cursor-pointer" >
                    {state === "login" ? "Don't have an account?" : "Already have an account?"}
                    <span className="text-indigo-400 hover:underline ml-1">{state === "login" ? "Sign up" : "Login"}</span>
                </p>
            </form>
           
    </div>
     
     

  )
}

export default Login
