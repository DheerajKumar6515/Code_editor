import Image from "next/image";
import Link from "next/link";
import React from "react";
import blogdata from "@/blogdata";
import BlogNav from "@/Components/Navbar/BlogNav";

function page() {
  return (
    <div className="w-full h-auto border-8 border-gray-400 rounded overflow-hidden">
      {/* blog Navbar */}
      <BlogNav />

      {/* content section */}
      <div className="w-full xl:w-[80%] m-auto px-2 xl:px-0 pt-3">
        <div className="flex items-center gap-3">
          <Link
            href={`/blog/${blogdata[0]?.id}`}
            key={`${blogdata[0]?.id}`}
            className="relative w-full xl:w-[60%] h-80 rounded-lg overflow-hidden"
          >
            <Image
              className="w-full h-full object-cover bg-center"
              src={blogdata[1]?.image}
              alt="blogimg"
              width={100}
              height={100}
            />
            <div className="w-full h-20 pl-3 pr-40 xl:pl-5 xl:pr-78 backdrop-blur-xs absolute bottom-0">
              <h1 className="text-white text-xl py-4 font-bold font-sans xl:text-lg">
                {blogdata[0]?.title}
              </h1>
            </div>
          </Link>

          <div className="w-[40%] h-80 rounded-lg px-1 hidden xl:block">
            <h2 className="font-medium font-sans text-sm tracking-wide">
              Other featured posts
            </h2>
            {/* list of posts */}

            {blogdata.slice(0, 5).map((blog) => (
              <div className="mt-2" key={blog.id}>
                <Link href={`/blog/${blog.id}`} className="flex items-center gap-2 mb-3">
                  <Image
                    className="rounded-lg"
                    src={blog.image}
                    alt="postimg"
                    width={70}
                    height={70}
                  />
                  <p className="text-xs font-medium tracking-wide">
                    {blog.title}
                  </p>
                </Link>
              </div>
            ))}

          </div>
        </div>

        {/* recentpost section */}
        <div className="flex items-center justify-between py-4">
          <h1 className="text-xl font-medium">Recent Posts</h1>
          <Link
            href="/blog/allpost"
            className="text-xs font-medium border border-gray-300 rounded-xl py-1 px-2 cursor-pointer text-black/80 hover:bg-green-500 hover:text-white"
          >
            All Posts
          </Link>
        </div>

        {/* blog card */}
        <div className="flex flex-wrap w-full items-center justify-center gap-8 pt-2 xl:gap-5 xl:justify-between 2xl:gap-4">
          {blogdata.slice(1, 5).map((blog) => (
            <Link
              href={`/blog/${blog.id}`}
              key={blog.id}
              className="max-w-72 w-full hover:-translate-y-0.5 transition duration-300"
            >
              <Image
                className="rounded-xl w-full"
                src={blog.image}
                alt="bloimg"
                width={200}
                height={200}
              />
              <h3 className="text-base text-slate-900 font-medium mt-3">
                {blog.title}
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-1">
                {blog.description.slice(0,50)}..
              </p>
              <div className="flex items-center gap-1 py-3 ">
                <div className="w-8 h-7 overflow-hidden rounded-full object-cover">
                   <Image
                  className="rounded-full"
                  src={blog.userImage}
                  alt="userimg"
                  width={30}
                  height={30}
                />
                </div>
                
                <p className="text-xs text-gray-700">{blog.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default page;
