//import Image from "next/image";
//https://dribbble.com/shots/26045791-Orbit-The-AI-Code-Editor-Landing-Page

import Heropage from "@/Components/Heropage/Heropage";
import Navbar from "@/Components/Navbar/Navbar";


export default function Home() {
  return (
   <div className="w-full h-screen bg-linear-to-bl from-stone-900 to-indigo-600 xl:bg-linear-to-r xl:from-black xl:to-blue-700">
      <Navbar/>
      <Heropage/>
   </div>
  );
}



