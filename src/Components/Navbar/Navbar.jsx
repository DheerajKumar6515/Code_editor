'use client'
import { usePathname } from "next/navigation"
import { CircleUserRound, Code, Handshake, House, Newspaper, PencilLine, WalletCards } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Login from "../Login/Login"
//import { useState } from "react"
import { useSession } from "next-auth/react";
import { stateData } from "@/store/stateData"


function Navbar() {
    const pathname=usePathname();
    const {data:session,status}=useSession();
    const {loginFormOpen,SetloginFormOpen,openHamburger,SetopenHamburger}=stateData()
    //const [isOpen, SetisOpen] = useState(false)
    //const [open,Setopen]=useState(false)

 
    return (
        <>
            {/* Login page */}
            {loginFormOpen ? <Login /> : ""}
            {/* navbar sectioon */}
            <div className="flex items-center justify-between px-3 xl:justify-center xl:gap-20 xl:py-1.5 pt-2.5 md:px-10 ">
                {/* for image */}
                <div className="flex items-center gap-1 text-xl">
                    <Image className="w-5 md:w-8 xl:w-7" src='/Logo.png' alt="logo" width={30} height={30} />
                    <Link href="/" className="text-sm md:text-3xl xl:text-base text-white/80 font-medium font-sans cursor-pointer">CoderRank</Link>
                </div>
                {/* for links */}
                <div className="xl:h-10.5 2xl:h-11 w-auto px-2 xl:flex justify-center rounded-xl bg-[#ffffff12] hidden lg:hidden ">
                    <ul className="text-white/50 flex items-center gap-10 ">
                        <Link href="/" className="backeffect flex items-center gap-1 font-medium text-base xl:text-sm"><House className="xl:w-4.5 2xl:w-5" /> Home</Link>
                        <Link href="/problem" className="backeffect flex items-center gap-1 font-medium text-base xl:text-sm"><Newspaper className="xl:w-4.5 2xl:w-5" /> Problem</Link>
                        <Link href="/developer" className="backeffect flex items-center gap-1 font-medium text-base xl:text-sm"><Code className="xl:w-4.5 2xl:w-5" /> Developer</Link>
                        <Link href="/blog" className="backeffect flex items-center gap-1 font-medium text-base xl:text-sm"><PencilLine className="xl:w-4.5 2xl:w-5" /> Blog</Link>
                        <Link href="/price" className="backeffect flex items-center gap-1 font-medium text-base xl:text-sm"><WalletCards className="xl:w-4.5 2xl:w-5" /> Pricing</Link>
                       <Link href="/collaboration" className="backeffect flex items-center gap-1 font-medium text-base xl:text-sm"><Handshake className="xl:w-4.5 2xl:w-5"/> Collaboration</Link>
                    </ul>
                </div>
                {/* for button */}
               {pathname === "/collaboration"? "": 
               <div className="flex items-center gap-3">
               <div onClick={() => SetloginFormOpen(true)} className="hidden xl:flex items-center gap-1 border-2 border-gray-500/60 px-1 md:py-2 xl:p-1 2xl:py-2 2xl:px-2.5 rounded-lg cursor-pointer">
                    <CircleUserRound className="w-4 md:w-10 xl:w-4 text-white/80" />
                    <button className="text-xs md:text-xl xl:text-sm text-white/80 font-medium cursor-pointer">Login or Register</button>

                </div>
                {/*admin button */}
                  {session?.user?.isAdmin ? <Link href="/admin" className="relative group">
                      <CircleUserRound className="w-4 hidden xl:block md:w-10 xl:w-7 text-white/80" />
                      <span className="text-white/50 scale-0 absolute top-7 -right-2 text-xs px-1 py-0.5 rounded bg-gray-600 group-hover:scale-100 transition-all duration-300">admin</span>
                   </Link>:""}
                </div>
                }

                {/* for mobile view */}
                <div>

                    <button onClick={()=>SetopenHamburger(!openHamburger)} aria-label="menu-btn" type="button" className="menu-btn inline-block xl:hidden active:scale-90 transition cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="white">
                            <path d="M 3 7 A 1.0001 1.0001 0 1 0 3 9 L 27 9 A 1.0001 1.0001 0 1 0 27 7 L 3 7 z M 3 14 A 1.0001 1.0001 0 1 0 3 16 L 27 16 A 1.0001 1.0001 0 1 0 27 14 L 3 14 z M 3 21 A 1.0001 1.0001 0 1 0 3 23 L 27 23 A 1.0001 1.0001 0 1 0 27 21 L 3 21 z"></path>
                        </svg>
                    </button>

                    <div className={`mobile-menu absolute top-14 left-0 w-full bg-white/50 p-5 ${openHamburger ? "block":"hidden "} xl:hidden`}>
                        <ul className="flex flex-col space-y-4 text-lg">
                            <li><Link href="/" className="text-sm font-medium text-black/90 md:text-lg">Home</Link></li>
                            <li><Link href="/problem" className="text-sm font-medium text-black/90 md:text-lg">Problems</Link></li>
                            <li><Link href="/blog" className="text-sm font-medium text-black/90 md:text-lg">Blogs</Link></li>
                            <li><Link href="/developer" className="text-sm font-medium text-black/90 md:text-lg">Developer</Link></li>
                            <li><Link href="/price" className="text-sm font-medium text-black/90 md:text-lg">Price</Link></li>
                            <li><Link href="/collaboration" className="text-sm font-medium text-black/90 md:text-lg">Collaboration</Link></li>
                            <li><Link href="/admin" className="text-sm font-medium text-black/90 md:text-lg">Admin</Link></li>
                        </ul>

                        <button onClick={()=>{
                            SetloginFormOpen(!loginFormOpen)
                            SetopenHamburger(false)
                        }} type="button" className="bg-white/80 font-medium text-gray-800 border border-gray-300 mt-6 md:text-lg text-sm hover:bg-gray-50 active:scale-95 transition-all w-40 h-11 rounded-full cursor-pointer">
                            Login or Register
                        </button>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Navbar

