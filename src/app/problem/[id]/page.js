"use client";
import { useParams } from "next/navigation";
import Editor from "@monaco-editor/react";
import Description from "@/Components/Description/Description";
import CodeEditorNav from "@/Components/Navbar/CodeEditorNav";
import CoderEditorNav1 from "@/Components/Navbar/CoderEditorNav1";
import ProblemListNav from "@/Components/Navbar/ProblemListNav";
import TestcaseNav from "@/Components/Navbar/TestcaseNav";
import { useRef, useState, useEffect } from "react";
import Split from "react-split";
import TestCaseQues from "@/Components/TestCase/TestCaseQues";
import { useListstore } from "@/store/useListstore";
import { problemData } from "@/store/problemData";
import Problems from "@/problems.json";
import { functionStore } from "@/store/functionStore";
import { stateData } from "@/store/stateData";

//for collaborattve
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
//import { MonacoBinding } from "y-monaco";
import { toast } from "react-toastify";
import { Lightbulb } from "lucide-react";

function SolveProblemPage() {
  const params = useParams();
  // const [isCollabActive, setIsCollabActive] = useState(false);
  //const [size, Setsize] = useState(13);
  // const [hintLoading, SethintLoading] = useState(false);
  const language = useListstore((state) => state.language);
  const {userCode,setUserCode,setActiveProblem,submitSolution}=problemData();
 // const userCode = problemData((state) => state.userCode);
  //const setUserCode = problemData((state) => state.setUserCode);
  //const setActiveProblem = problemData((state) => state.setActiveProblem);
  //const submitSolution = problemData((state) => state.submitSolution);
  const setFunctions = functionStore((state) => state.setFunctions);
  const {
    size,
    Setsize,
    isCollabActive,
    setIsCollabActive,
    hintLoading,
    SethintLoading,
    problemId,
    SetproblemId
  } = stateData();



  //const [isClient, setIsClient] = useState(false);

  const languageMap = {
    JavaScript: "javascript",
    TypeScript: "typescript",
    Python: "python",
    Java: "java",
    "C++": "cpp",
    C: "c",
    "C#": "csharp",
  };

  const code = {
    JavaScript: `function solution(nums,target) {
    // Write your code here
    
    return null;
}`,

    TypeScript: `function solution(nums:any,target:any): any {
    // Write your code here
    
    return null;
}`,

    Python: `def solution(nums,target):
    # Write your code here
    pass`,

    Java: `class Solution {
    public static void main(String[] args) {
        // Write your code here
    }
}`,

    "C++": `#include <iostream>
using namespace std;

class Solution {
public:
    void solution(vector<int>& nums,int target) {
        // Write your code here
    }
};`,

    C: `#include <stdio.h>

void solution(nums,target) {
    // Write your code here
}

int main() {
    solution();
    return 0;
}`,

    "C#": `using System;

class Solution {
    static void Main(nums,target) {
        // Write your code here
    }
}`,
  };

  const editorRef = useRef(null);
  const providerRef = useRef(null);

  const handleEditorDidMount = (editor, monaco) => {
    // Save editor reference
    editorRef.current = editor;

    // // ✅ Disable JS errors
    // monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
    //   noSemanticValidation: true,
    //   noSyntaxValidation: true,
    // });

    // // ✅ Disable TS errors
    // monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
    //   noSemanticValidation: true,
    //   noSyntaxValidation: true,
    // });
  };

  function showValue() {
    if (!params.id) return;
    Problems.filter((ques) => {
      if (ques.id == params.id) {
        setActiveProblem({
          id: ques.id,
          title: ques.title,
          testCases: ques.examples, // e.g., [{input: "...", expected: "..."}]
          defaultCode: userCode,
        });
      }
    });

    submitSolution();
  }

  const toggleCollab = async () => {
    try {
      if (!isCollabActive) {
        //start collab
        const doc = new Y.Doc();

        const { MonacoBinding } = await import("y-monaco");
        // use problem id
        const provider = new WebsocketProvider(
          "wss://localhost:3000/problem",
          `leetcode-problemNo-${params.id}`,
          doc,
        );

        //handle connection status
        provider.on("status", (event) => {
          // console.log(event.status)
          if (event.status === "connected") {
            toast.success("Synced with peers");
          } else if (event.status === "connecting") {
            toast.loading("Reconnecting...");
          }
        });
        //handle connection error
        provider.on("connection-error", (error) => {
          toast.error("Connection failed. Check your internet.");
        });

        const yText = doc.getText("monaco");
        const binding = new MonacoBinding(
          yText,
          editorRef.current.getModel(),
          new Set([editorRef.current]),
          provider.awareness,
        );

        //store refs to disconnect later
        providerRef.current = { provider, doc, binding };
        setIsCollabActive(true);
      } else {
        toast("End collaboration.");
        //stop collab
        providerRef.current.provider.disconnect();
        providerRef.current.doc.destroy();
        providerRef.current.binding.destroy();
        providerRef.current = null;
        setIsCollabActive(false);
      }
    } catch (err) {
      toast.error("Failed to initialize collaboration.");
    }
  };

  const getAIHint = async () => {
    if (!params.id) return;
    const ques = Problems.filter((prob) => prob.id == params.id).map(
      (titl) => titl.title,
    );
    const currentCode = editorRef.current.getValue();
    const response = await fetch("/api/ai/hint", {
      method: "POST",
      body: JSON.stringify({
        code: currentCode,
        problem: ques.toString(),
        lastError: "",
      }),
    });

    const data = await response.json();
    toast(data.hint);
    SethintLoading(false);
  };

//set problemid
  // useEffect(()=>{
  //   if(params){
  //     SetproblemId(params.id);
  //   }

  // },[params])

  //set some function to zustand
  useEffect(() => {
    setFunctions({
      showValue,
      toggleCollab,
    });
  }, []);



  // useEffect(() => {
  //   setIsClient(true);
  // }, []);

  // if (!isClient) return null;

  // if (!hasHydrated) {
  // // return <div className="h-screen bg-[#1e1e1e] flex items-center justify-center text-white">Loading Editor...</div>;
  // }

  // const splitRef = useRef(null);

  // useEffect(() => {
  //   // Main horizontal split: Description | (Editor + Tests)
  //   Split(['#split-left', '#split-right'], {
  //     sizes: [40, 60],
  //     minSize: 300,
  //     gutterSize: 8,
  //     cursor: 'col-resize',
  //   });

  //   // Vertical split: Editor / Test Cases
  //   Split(['#editor-section', '#testcase-section'], {
  //     direction: 'vertical',
  //     sizes: [70, 30],
  //     minSize: 100,
  //     gutterSize: 8,
  //     cursor: 'row-resize',
  //   });
  // }, []);

  return (
    <div className="w-full h-screen bg-black">
      <ProblemListNav />
      <Split
        className="split w-full h-[93vh] rounded-xl"
        sizes={[50, 50]}
        minSize={0}
      >
        <div className="scrollbar overflow-y-scroll">
          <Description params={params} />
        </div>

        <div>
          <Split
            className="flex flex-col w-full h-[93vh]"
            direction="vertical"
            sizes={[95, 5]}
          >
            <div className="scrollbar overflow-y-scroll relative">
              <div
                onClick={() => {
                  getAIHint;
                  SethintLoading(true);
                }}
                className="text-white absolute z-50 right-8 bottom-8  group text-xs flex items-center justify-center bg-neutral-600 w-10 rounded-full p-1 cursor-pointer"
              >
                {hintLoading ? (
                  <div
                    className="animate-spin inline-block size-5 border-3 border-blue-500 border-t-transparent rounded-[999px] text-primary"
                    role="status"
                    aria-label="loading"
                  >
                    <span className="sr-only">Loading...</span>
                  </div>
                ) : (
                  <Lightbulb className="w-4 group-hover:text-yellow-200" />
                )}
                <span className="absolute top-9 bg-neutral-600 scale-0 group-hover:scale-100 p-1 rounded-lg ">
                  hint
                </span>
              </div>
              <CodeEditorNav />
              <CoderEditorNav1 Setsize={Setsize} />
              <Editor
                height="100%"
                theme="vs-dark"
                language={languageMap[language]}
                value={code[language] || ""}
                defaultValue="// Select a language"
                onMount={handleEditorDidMount}
                onChange={(value) => setUserCode(value || "")}
                options={{
                  fontSize: size <= 0 ? "12" : size, // Set font size in pixels
                }}
              />
              ;
            </div>
            <div className="scrollbar overflow-y-scroll">
              <TestcaseNav />
              <TestCaseQues params={params} editorRef={editorRef} />
            </div>
          </Split>
        </div>
      </Split>
    </div>
  );
}

export default SolveProblemPage;
