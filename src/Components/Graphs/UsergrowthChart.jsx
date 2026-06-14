import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,  ResponsiveContainer, } from 'recharts';

function UsergrowthChart() {
   const data = [
  { date: "May 12", users: 78000 },
  { date: "May 14", users: 90000 },
  { date: "May 16", users: 86000 },
  { date: "May 18", users: 102000 },
  { date: "May 20", users: 98000 },
  { date: "May 22", users: 110000 },
  { date: "May 24", users: 108000 },
  { date: "May 26", users: 111000 },
  { date: "May 28", users: 106000 },
  { date: "May 30", users: 104000 },
  { date: "Jun 2", users: 123000 },
  { date: "Jun 5", users: 120000 },
  { date: "Jun 8", users: 138000 },
  { date: "Jun 10", users: 132000 },
  { date: "Jun 12", users: 156000 },
];

  return (
    <div className="rounded-2xl h-72.5 bg-[#111827] p-2 xl:p-5 text-white">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xs font-medium text-slate-300">
            User Growth
          </h3>

          <h2 className="mt-1 text-2xl font-bold">
            128,456
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Total Users
          </p>

          <p className="mt-3 flex items-center gap-2 text-sm">
            <span className="font-semibold text-emerald-400">
              ↗ 12.5%
            </span>

            <span className="text-slate-400">
              vs Apr 12 – May 12, 2024
            </span>
          </p>
        </div>

        <select className="rounded-lg border border-slate-700 bg-black xl:px-2 xl:py-1.5 xl:text-sm text-xs px-1 py-1 text-slate-300">
          <option>30 Days</option>
          <option>90 Days</option>
          <option>1 Year</option>
        </select>
      </div>

      {/* Chart */}
      <div className="mt-0.5 h-34">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="growthGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#7C3AED"
                  stopOpacity={0.45}
                />
                <stop
                  offset="100%"
                  stopColor="#7C3AED"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
            />

            <YAxis
              hide
              domain={[0, 160000]}
            />

            <Tooltip
              contentStyle={{
                background: "#111827",
                border: "1px solid #374151",
                borderRadius: "12px",
              }}
              formatter={(value) =>
                Number(value).toLocaleString()
              }
            />

            <Area
              type="monotone"
              dataKey="users"
              stroke="#8B5CF6"
              strokeWidth={3}
              fill="url(#growthGradient)"
              dot={false}
              activeDot={{
                r: 5,
                fill: "#8B5CF6",
                stroke: "#fff",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}


export default UsergrowthChart
