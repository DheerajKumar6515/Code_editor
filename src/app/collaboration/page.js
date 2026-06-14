"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";
import Split from "react-split";
import { Editor } from "@monaco-editor/react";
import Navbar from "@/Components/Navbar/Navbar";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { toast } from "react-toastify";
import Link from "next/link";
import { MoveLeft } from "lucide-react";
//import { MonacoBinding } from "y-monaco";

function page() {
  const [username, Setusername] = useState(
  //   () => {
  //   return typeof window !== "undefined"
  //     ? new URLSearchParams(window.location.search).get("username") || ""
  //     : "";
  // }
  ""
);
  const [user, Setuser] = useState([]);
  const [isClient, setIsClient] = useState(false);

  const editorRef = useRef();
  const providerRef = useRef();

  const doc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => doc.getText("monaco"), [doc]);

  const handleMount = async (editor) => {
    editorRef.current = editor;
    try{
    if(!editorRef.current) return

    if (username && editorRef.current) {
      if (providerRef.current) {
        providerRef.current.provider.disconnect();
        providerRef.current.doc.destroy();
      }

      const { MonacoBinding } = await import("y-monaco");

      const provider = new WebsocketProvider(
        "ws://localhost:3000/collaboration",
        "shared-monaco-room",
        doc,
      );

      //handle connection status
      provider.on("status",(event)=>{
        if(event.status === "connected"){
          toast.success("Synced with peers")
        }else if(event.status === "connecting"){
          toast.loading("Reconnecting...")
        }
      })
      //handle connection error
      provider.on('connection-error',(error)=>{
        toast.error("Connection failed. Check your internet.");
      })

      //Awerence Presence set
      const awareness = provider.awareness;
    const colors = ['#30bced', '#6eeb83', '#ffbc42', '#ecd444', '#ee6352'];
    const myColor = colors[Math.floor(Math.random() * colors.length)];

    awareness.setLocalStateField("user", { 
      username: username,
      color: myColor 
    });

      const binding = new MonacoBinding(
        yText,
        editorRef.current.getModel(),
        new Set([editorRef.current]),
        provider.awareness,
      );

      provider.awareness.setLocalStateField("user", { username });
      provider.awareness.on("change", () => {
        const states = Array.from(provider.awareness.getStates().values());
        Setuser(
          states
            .filter((state) => state.user && state.user.username)
            .map((state) => state.user.username),
        );
      });

      providerRef.current = { provider, binding, doc };
    } else {
      providerRef.current.provider.disconnect();
      providerRef.current.doc.destroy();
      providerRef.current.binding.destroy();
      providerRef.current = null;
    }
  }catch(err){
    console.log("")
  }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const joinUser = e.target.username.value;
    Setusername(joinUser);
    window.history.pushState({}, "", "?username" + e.target.username.value);
  };

  const handleDisconnect = () => {
    if (providerRef.current) {
      providerRef.current.provider.disconnect();
      providerRef.current.doc.destroy();
      providerRef.current.binding.destroy();
      providerRef.current = null;
      window.history.replaceState({}, "", window.location.pathname);
      toast("Collab Disconnected...");
    }
  };

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  return (
    <>
    {!username ? (
       <section className="bg-black relative h-auto xl:h-screen flex items-center justify-center px-4 py-24">
        <Link href="/" className="group"><MoveLeft className="w-8 border rounded-xl absolute top-5 right-5 text-white/80 cursor-pointer" />
                 <p className="text-white text-xs absolute top-12 right-5 bg-gray-600 p-1 rounded-lg scale-0 group-hover:scale-100 transition-all duration-300 ease-in-out">Back</p>
          </Link>
        <div className="w-full mx-auto flex flex-col md:flex-row max-md:items-center justify-center gap-12 md:gap-16">
          {/* Left Side */}
          <div className="flex flex-col mt-10">
            <p className="text-sm max-md:text-center font-medium text-green-600 uppercase mb-2">
              Code Sync
            </p>
            <h1 className="text-5xl/14 max-md:text-center font-bold text-white max-w-2xs mb-4">
              Turn Ideas Into Code, At The Speed Of Thougth.
            </h1>
            <p className="text-base/5.5 text-zinc-500 max-md:text-center max-w-2xs">
              Our platform translate your ideas into clean, scalable code. So
              you can focus on solving problems, not building from scratch.
            </p>
            <div className="flex items-center max-md:justify-center gap-4 mt-7 cursor-pointer">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 18.33a8.333 8.333 0 1 0 0-16.666 8.333 8.333 0 0 0 0 16.667"
                  stroke="#71717b"
                  strokeWidth="1.667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.942 4.242C12.683 7.617 8.333 8.701 1.875 9.117m16.25 1.58c-5.517-1.175-10.117.834-13.65 5.267"
                  stroke="#71717b"
                  strokeWidth="1.667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7.133 2.29c3.642 5 5 7.85 6.667 14.766"
                  stroke="#71717b"
                  strokeWidth="1.667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.333 6.664a5 5 0 0 1 5 5v5.833H15v-5.833a1.667 1.667 0 1 0-3.333 0v5.833H8.333v-5.833a5 5 0 0 1 5-5M5 7.5H1.667v10H5zM3.333 4.997a1.667 1.667 0 1 0 0-3.333 1.667 1.667 0 0 0 0 3.333"
                  stroke="#71717b"
                  strokeWidth="1.667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.333 3.335s-.583 1.75-1.666 2.833c1.333 8.333-7.834 14.417-15 9.667 1.833.083 3.666-.5 5-1.667-4.167-1.25-6.25-6.167-4.167-10C4.333 6.335 7.167 7.585 10 7.501c-.75-3.5 3.333-5.5 5.833-3.166.917 0 2.5-1 2.5-1"
                  stroke="#71717b"
                  strokeWidth="1.667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.5 17.004a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0 2 2 0 0 1 1.4 1.4 24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0 2 2 0 0 1-1.4-1.4"
                  stroke="#71717b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="m10 15 5-3-5-3z"
                  stroke="#71717b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="w-full max-w-sm border border-neutral-800 rounded-2xl p-8">
            <h2 className="text-base font-medium text-white mb-5.5">
              Let's Collab..
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2.5">
                <label className="text-xs text-zinc-400">Name</label>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter your name"
                  required
                  className="bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-neutral-600 transition-colors"
                />
              </div>

              <button 
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white text-base py-3 rounded-lg transition-colors cursor-pointer mt-1"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </section>):
    (<div className="w-full h-screen bg-black">
      <Navbar />
      <Split
        className="split w-full h-[92vh] rounded-xl"
        sizes={[12, 88]}
        minSize={0}
      >
        {/* for userName */}
        <div className="bg-white/70 p-2 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-medium text-center">Collab Users</h3>

            <div className="pt-2">
              {user.map((collbuser, idx) => (
                <p key={idx} className="text-sm font-mono py-1">
                  {collbuser}
                </p>
              ))}
            </div>
          </div>

          <div
            onClick={handleDisconnect}
            className="bg-green-600 mb-2 hover:bg-green-600 p-1 cursor-pointer rounded text-white"
          >
            <p className="text-center">Leave</p>
          </div>
        </div>

        {/* Editor */}
        <div className="bg-neutral-500">
          <Editor
            height="100%"
            theme="vs-dark"
            language="javascript"
            defaultValue="// start collaboration ..."
            onMount={handleMount}
          />
        </div>
      </Split>
    </div>)
    }
    </>
  );
}

export default page;
