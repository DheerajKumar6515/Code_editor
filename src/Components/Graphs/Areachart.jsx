import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,ResponsiveContainer, } from 'recharts';

const data = [
  { date: "May 12", submissions: 15000 },
  { date: "May 14", submissions: 21000 },
  { date: "May 16", submissions: 18000 },
  { date: "May 18", submissions: 27000 },
  { date: "May 20", submissions: 25000 },
  { date: "May 22", submissions: 31000 },
  { date: "May 24", submissions: 26000 },
  { date: "May 26", submissions: 30000 },
  { date: "May 28", submissions: 35673 },
  { date: "May 30", submissions: 28000 },
  { date: "Jun 2", submissions: 16000 },
  { date: "Jun 5", submissions: 22000 },
  { date: "Jun 8", submissions: 19000 },
  { date: "Jun 10", submissions: 25000 },
  { date: "Jun 12", submissions: 30000 },
  { date: "Jun 14", submissions: 23000 },
];
// #endregion
const Areachart = () => {
  return (
     <div className="rounded-xl h-72.5 bg-[#111827] p-3">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-xs font-semibold text-white/80">
          Submissions Overview
        </h2>

        <select className="rounded-lg border border-slate-700 bg-black xl:px-2 xl:py-1.5 xl:text-sm text-xs px-1 py-1 text-white">
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </div>

      <div className="h-60 ">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="submissionGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#8B5CF6"
                  stopOpacity={0.45}
                />
                <stop
                  offset="95%"
                  stopColor="#8B5CF6"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#1E293B"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{ fill: "#94A3B8" }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: "#94A3B8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) =>
                `${value / 1000}K`
              }
            />

            <Tooltip
              contentStyle={{
                background: "#111827",
                border: "1px solid #374151",
                borderRadius: "12px",
              }}
              labelStyle={{
                color: "#fff",
              }}
              formatter={(value) => [
                `${Number(value).toLocaleString()} submissions`,
                "",
              ]}
            />

            <Area
              type="monotone"
              dataKey="submissions"
              stroke="#8B5CF6"
              strokeWidth={2.5}
              fill="url(#submissionGradient)"
              dot={false}
              activeDot={{
                r: 5,
                fill: "#8B5CF6",
                strokeWidth: 2,
                stroke: "#fff",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};



export default Areachart;