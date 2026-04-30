//"use client";
import React from 'react'
//import { useParams } from 'next/navigation';
import BlogNav from '@/Components/Navbar/BlogNav';
import blogdata from '@/blogdata.json'
import Image from 'next/image';
import Link from 'next/link';
 
async function page({params}) {
   //const value=useParams()
    const value=await params;
 // console.log(blogdata.filter((e)=>e.id == value.id))
  return (
    <div>
        
      {/* blognav */}
      <BlogNav/>
      
      <div className='w-[60%] m-auto pt-6'>

        {blogdata.filter((e)=>e.id == value.id).map((blog)=>(
          <div key={blog.id}>
           <div className='w-2/3 m-auto'>
         <h1 className='text-4xl font-medium tracking-wide'>{blog.title}</h1>
         <p className='py-4'>{blog.description}</p>
        </div>

         <div className='h-104'>
            <Image className='w-full h-full' src={blog.image} alt='blogimg' width={500} height={500}/>
         </div>

          <div className='w-2/3 m-auto'>
             <p className='pt-5 text-neutral-600 '>{blog.content}</p>
          </div>

          </div>
        ))}
       
          {/* relatednews */}
          <div className='mt-2'>
            <h2 className='uppercase text-xl font-medium py-5'>related news</h2>
             
             <div className='flex items-center gap-6'>
                {blogdata.slice(0,3).map((blog) => (
            <Link
              href={`/blog/${blog.id}`}
              key={blog.id}
              className="max-w-72 w-full hover:-translate-y-0.5 transition duration-300"
            >
              <Image
                className="rounded-xl w-full"
                src={blog.image}
                alt="bloimg"
                width={100}
                height={100}
              />
              <h3 className="text-base text-slate-900 font-medium mt-3">
                {blog.title.slice(0,35)}..
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-1">
                {blog.description.slice(0,50)}..
              </p>
              <div className="flex items-center gap-1 py-3">
                <Image
                  className="rounded-full"
                  src={blog.userImage}
                  alt="userimg"
                  width={30}
                  height={30}
                />
                <p className="text-xs text-gray-700">{blog.name}</p>
              </div>
            </Link>
          ))}
             </div>

          </div>

      </div>

    </div>
  )
}

export default page
