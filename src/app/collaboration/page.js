"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";
import Split from "react-split";
import { Editor } from "@monaco-editor/react";
import Navbar from "@/Components/Navbar/Navbar";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { toast } from "react-toastify";
//import { MonacoBinding } from "y-monaco";

function page() {
  const [username, Setusername] = useState(() => {
    return typeof window !== "undefined" 
  ? new URLSearchParams(window.location.search).get("username") || "" : "";
  });
  const [user, Setuser] = useState([]);



  const editorRef = useRef();
  const providerRef = useRef();

  const doc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => doc.getText("monaco"), [doc]);

  const handleMount = async (editor) => {
    editorRef.current = editor;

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
    }else{
        providerRef.current.provider.disconnect();
        providerRef.current.doc.destroy();
        providerRef.current.binding.destroy();
        providerRef.current = null;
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
      toast('Collab Disconnected...');
    }
  };

  if (!username) {
    return (
      <div className="w-full h-screen bg-linear-to-tr from-indigo-800 to-black flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="border border-white/50 px-2 rounded py-5"
        >
          <h1 className="text-center text-white text-2xl font-bold py-2">
            Code <span className="text-green-500">Sync</span>
          </h1>
          <div className="flex flex-col items-center justify-center">
            <input
              className="bg-white/50 w-60 p-1.5 rounded outline-0"
              type="text"
              name="username"
              placeholder="Enter your name.."
              required
            />
            <button
              type="submit"
              className="text-white mt-2 bg-green-600 w-60 rounded-lg py-2 font-medium cursor-pointer"
            >
              Join
            </button>
          </div>
        </form>
      </div>
    );
  }


  return (
    <div className="w-full h-screen bg-black">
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
              {user.map((collbuser,idx)=>(
                <p key={idx} className="text-sm font-mono py-1">{collbuser}</p>
              ))}
            </div>
          </div>

          <div onClick={handleDisconnect} className="bg-green-600 hover:bg-green-600 p-1 cursor-pointer rounded text-white">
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
    </div>
  );
}

export default page;
