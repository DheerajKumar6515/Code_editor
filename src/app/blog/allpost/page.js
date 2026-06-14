import React from 'react'
import BlogNav from '@/Components/Navbar/BlogNav'
import Link from 'next/link'
import Image from 'next/image'
import blogdata from '@/blogdata'

function page() {
  return (
    <div className='w-full h-auto border-8 border-gray-400 rounded overflow-hidden'>
      
      {/* navbar */}
      <BlogNav/>

      {/* allblogs */}
      <div className='w-full xl:w-[80%] m-auto px-2 xl:px-0 pt-3'>
   
       <div className="flex flex-wrap w-full items-center justify-center gap-5 pt-2 xl:justify-start 2xl:gap-4">
 
                {blogdata.map((blog)=>(
                   <Link href={`/blog/${blog.id}`} key={blog.id} className="max-w-72 w-full hover:-translate-y-0.5 transition duration-300">
                    <div>
                      <Image className="rounded-xl w-full" src={blog.image} alt="blogimg" width={200} height={200} />
                    </div>                   
                    <h3 className="text-base text-slate-900 font-medium mt-3">{blog.title.slice(0,36)}..</h3>
                    <p className="text-xs text-slate-500 font-medium mt-1">{blog.description.slice(0,50)}</p>
                    <div className='flex items-center gap-1 py-3 '>
                      <div className='w-8 h-7 overflow-hidden rounded-full object-cover'>
                       <Image className='rounded-full' src={blog.userImage} alt="userimg" width={30} height={30} />
                      </div>
                       <p className='text-xs text-gray-700'>{blog.name}</p>
                    </div>
                </Link>
               ))}

            
        </div>

         </div>



    </div>
  )
}

export default page
