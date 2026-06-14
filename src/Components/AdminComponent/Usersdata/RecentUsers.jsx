import React from 'react'

function RecentUsers() {

const users = [
  {
    name: "Arjun Sharma",
    email: "arjun@example.com",
    role: "Premium",
    joined: "Jun 12, 2024",
    status: "Active",
    avatar: "A",
    color: "bg-purple-500",
  },
  {
    name: "Priya Patel",
    email: "priya@example.com",
    role: "Regular",
    joined: "Jun 12, 2024",
    status: "Active",
    avatar: "P",
    color: "bg-violet-500",
  },
  {
    name: "Rahul Verma",
    email: "rahul@example.com",
    role: "Regular",
    joined: "Jun 11, 2024",
    status: "Active",
    avatar: "R",
    color: "bg-indigo-500",
  },
  {
    name: "Sneha Iyer",
    email: "sneha@example.com",
    role: "Premium",
    joined: "Jun 11, 2024",
    status: "Active",
    avatar: "S",
    color: "bg-purple-600",
  },
  {
    name: "Dev Kumar",
    email: "dev@example.com",
    role: "Regular",
    joined: "Jun 10, 2024",
    status: "Inactive",
    avatar: "D",
    color: "bg-purple-700",
  },
];

  return (
    <div className="w-full max-w-5xl h-85 rounded-2xl border border-slate-800 bg-[#111827] p-2.5 shadow-xl">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xs font-semibold text-white/80">
          Recent Users
        </h2>

        <button className="rounded-lg border border-slate-700 px-2 py-1 text-xs cursor-pointer text-slate-300 transition hover:bg-slate-800">
          View All
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-5 gap-4 border-b border-slate-800 pb-1.5 text-xs text-slate-400">
        <div>User</div>
        <div>Email</div>
        <div>Role</div>
        <div>Joined At</div>
        <div>Status</div>
      </div>

      {/* Rows */}
      <div className="mt-0">
        {users.map((user, index) => (
          <div
            key={index}
            className="grid grid-cols-5 items-center gap-4 py-2.5 hover:bg-gray-800/20 transition-colors"
          >
            {/* User */}
            <div className="flex items-center gap-2">
              <div
                className={`flex h-6 w-8 items-center justify-center rounded-full text-sm font-semibold text-white ${user.color}`}
              >
                {user.avatar}
              </div>

              <span className="text-xs text-slate-200">
                {user.name}
              </span>
            </div>

            {/* Email */}
            <div className="text-xs text-slate-400">
              {user.email}
            </div>

            {/* Role */}
            <div>
              <span
                className={`rounded-full px-2 py-1 text-xs font-medium ${
                  user.role === "Premium"
                    ? "bg-green-500/15 text-green-400"
                    : "bg-slate-700/40 text-slate-300"
                }`}
              >
                {user.role}
              </span>
            </div>

            {/* Joined */}
            <div className="text-xs text-slate-400">
              {user.joined}
            </div>

            {/* Status */}
            <div>
              <span
                className={`rounded-full px-2 py-1 text-xs font-medium ${
                  user.status === "Active"
                    ? "bg-green-500/15 text-green-400"
                    : "bg-red-500/15 text-red-400"
                }`}
              >
                {user.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentUsers
