"use client";

import { useState, useEffect, useRef } from "react";
import { Clock, RotateCcw } from "lucide-react";
import { stateData } from "@/store/stateData";

export default function Stopwatch() {
  const {time, setTime,running, setRunning,showTimer, setShowTimer}=stateData()
 // const [time, setTime] = useState(0);
  //const [running, setRunning] = useState(false);
 // const [showTimer, setShowTimer] = useState(false);

  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [running]);

  const startTimer = () => {
    setShowTimer(true);
    setRunning(!running);
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setTime(0);
    setRunning(false);
     setShowTimer(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");

    return `${mins}:${secs}`;
  };

  return (
    <div className="flex items-center gap-4 text-white bg-zinc-900 px-4 py-1 rounded-lg w-fit">

      {/* Show timer only after clicking clock */}
      {showTimer && (
        <span className="font-mono text-base text-gray-300">
          {formatTime(time)}
        </span>
      )}

      {/* Start Stopwatch */}
      <Clock
        size={18}
        className="cursor-pointer text-gray-400 hover:text-green-400"
        onClick={startTimer}
      />

      {/* Reset Stopwatch */}
      <RotateCcw
        size={18}
        className="cursor-pointer text-gray-400 hover:text-red-400"
        onClick={resetTimer}
      />

    </div>
  );
}