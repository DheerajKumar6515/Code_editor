import { Sun, Bell, Users, CodeXml, ShoppingBag, Trophy, MessageSquare, LogOut } from "lucide-react"
import Areachart from "../Graphs/Areachart"
import UsergrowthChart from "../Graphs/UsergrowthChart"
import PieCharts from "../Graphs/PieCharts"
import RecentUsers from "@/Components/AdminComponent/Usersdata/RecentUsers"
import RecentSubmissions from "@/Components/AdminComponent/Usersdata/RecentSubmissions"
import TopProblems from "@/Components/AdminComponent/Usersdata/TopProblems"
import SystemOverview from "@/Components/AdminComponent/Usersdata/SystemOverview"
import { signOut } from "next-auth/react"
import Link from "next/link"


function Dashboard() {

  const cards = [
    {
      icons: <Users className="w-5 text-[#8B5CF6]" />,
      name: "Total Users",
      counts: "128,456",
    },
    {
      icons: <CodeXml className="w-5 text-[#22C55E]" />,
      name: "Problems",
      counts: "2,543",
    },
    {
      icons: <ShoppingBag className="w-5 text-[#F59E0B]" />,
      name: "Submissions",
      counts: "1.2M",
    },
    {
      icons: <Trophy className="w-5 text-[#3B82F6]" />,
      name: "Contests",
      counts: "156",

    },
    {
      icons: <MessageSquare className="w-5 text-[#EF4444]" />,
      name: "Discussions",
      counts: "24,568",
    },
  ]
  return (
    <div className='text-white'>

      {/* dsahboard nav */}
      <div className="flex items-center justify-between px-1 xl:px-0">
        {/* headline */}
        <div>
          <h3 className="capitalize text-lg font-medium">dashboard</h3>
          <p className="text-[9px] tracking-wide font-light text-[#9CA3AF]">Overview of CoderRank platform</p>
        </div>

        {/* searchbar */}
        <div className="flex items-center gap-18">

          <div className="hidden xl:flex items-center border pl-3 gap-2 bg-transparent border-gray-500/30 h-8 rounded-md overflow-hidden max-w-md w-60">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 30 30" fill="#6B7280">
              <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8" />
            </svg>
            <input type="text" placeholder="Search users,problems,contests.." className="w-full h-full outline-none text-gray-500 placeholder-gray-500 text-xs" />
          </div>

          <div className="flex items-center gap-2.5">
            <Sun className="w-4 cursor-pointer text-gray-400" />
            <div className="group relative">
              <Bell className="w-4 cursor-pointer text-gray-400" />
              <p className="text-[8px] bg-red-500 rounded-full text-center w-3 absolute top-0.5 left-2 cursor-pointer">12</p>
              <span className="absolute -right-7 scale-0 group-hover:scale-100 transition-all duration-300 text-xs text-white/70 bg-[#24304a] p-1 rounded">Notification</span>
            </div>
            <div onClick={() =>
              signOut({ callbackUrl: "/" })
            } className="group relative">
              <span><LogOut className="w-4 cursor-pointer text-gray-400" />
              </span>
              <span className="absolute -right-1 scale-0 group-hover:scale-100 transition-all duration-300 text-xs text-white/70 bg-[#24304a] p-1 rounded">Logout</span>
            </div>
          </div>

        </div>

      </div>

      {/* cards */}

      <div className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">

        {cards.map((card, indx) => (
          <div key={indx} className={`flex justify-center gap-3 p-5 bg-[#111827] rounded-md h-20`}>
            <p className={`w-7 h-7 rounded-lg flex items-center justify-center bg-purple-800/30`}>{card.icons}
            </p>
            <div>
              <p className="text-[#9CA3AF] text-[10px]">{card.name}</p>
              <h1 className="font-medium">{card.counts}</h1>
            </div>
          </div>
        ))}

      </div>

      {/* charts */}
      <div className="grid grid-cols-1 md:grig-cols-2 xl:grid-cols-3 gap-2 mt-2.5">
        <Areachart />
        <UsergrowthChart />
        <PieCharts />
      </div>

      {/* users data */}
      <div className="grid grid-cols-1 md:grig-cols-2 xl:grid-cols-3 gap-2 mt-2.5">
        <RecentUsers />
        <RecentSubmissions />
        <TopProblems />
      </div>

      {/* system overview */}
      <div>
        <SystemOverview />
      </div>



    </div>
  )
}

export default Dashboard
