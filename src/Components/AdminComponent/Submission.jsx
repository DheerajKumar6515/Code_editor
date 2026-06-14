import React from 'react'

function Submission({status}) {
  const submissions = [
  {
    user: "arjun_sharma",
    problem: "Two Sum",
    language: "Python",
    status: "Accepted",
    time: "2m ago",
  },
  {
    user: "priya_patel",
    problem: "Valid Parentheses",
    language: "JavaScript",
    status: "Accepted",
    time: "5m ago",
  },
  {
    user: "rahul_verma",
    problem: "Merge Intervals",
    language: "C++",
    status: "Wrong Answer",
    time: "7m ago",
  },
  {
    user: "sneha_iyer",
    problem: "Reverse Linked List",
    language: "Java",
    status: "Accepted",
    time: "10m ago",
  },
  {
    user: "dev_kumar",
    problem: "Climbing Stairs",
    language: "Python",
    status: "Time Limit",
    time: "12m ago",
  },
];

const getStatusStyle = (status) => {
    switch (status) {
      case "Accepted":
        return "bg-green-500/15 text-green-400";

      case "Wrong Answer":
        return "bg-red-500/15 text-red-400";

      case "Time Limit":
        return "bg-yellow-500/15 text-yellow-400";

      default:
        return "bg-slate-500/15 text-slate-400";
    }
  };


  return (
       <div className="w-full h-screen rounded-2xl border border-slate-800 bg-[#111827] p-3 shadow-xl scrollbar xl:h-178 xl:overflow-y-scroll">
      {/* Header */}
      <div className="mb-2.5 xl:mb-3 flex items-center justify-between">
        <h2 className="text-xs font-semibold text-white/80 xl:text-xl">
          Recent Submissions
        </h2>

        {/* <button className="rounded-lg border border-slate-700 px-2 py-1 text-xs text-slate-300 transition hover:bg-slate-800">
          View All
        </button> */}
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-5 gap-4 border-b border-slate-800 pb-2.5 text-xs xl:text-sm  text-slate-400">
        <div>User</div>
        <div>Problem</div>
        <div>Language</div>
        <div>Status</div>
        <div>Time</div>
      </div>

      {/* Rows */}
      <div className="mt-0">
        {submissions.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-5 items-center gap-4 py-2 hover:bg-gray-800/20 transition-colors"
          >
            <div className="text-xs text-slate-200 xl:text-sm ">
              {item.user}
            </div>

            <div className="text-xs text-slate-200 xl:text-sm ">
              {item.problem}
            </div>

            <div className="text-xs text-slate-300 xl:text-sm ">
              {item.language}
            </div>

            <div>
              <span
                className={`rounded-md px-2 py-1 text-xs font-medium ${getStatusStyle(
                  item.status
                )}`}
              >
                {item.status}
              </span>
            </div>

            <div className="text-xs text-slate-400 xl:text-sm ">
              {item.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Submission
