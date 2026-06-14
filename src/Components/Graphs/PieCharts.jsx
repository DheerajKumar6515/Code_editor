import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

 const data = [
  {
    name: "Regular Users",
    value: 107845,
    color: "#8B5CF6",
  },
  {
    name: "Premium Users",
    value: 15847,
    color: "#22C55E",
  },
  {
    name: "Admin",
    value: 2764,
    color: "#FBBF24",
  },
  {
    name: "Moderator",
    value: 2000,
    color: "#EC4899",
  },
];
const total = data.reduce((sum, item) => sum + item.value, 0);

function PieCharts() {
 

  return (
     <div className="flex items-center justify-between h-72.5 rounded-xl bg-[#111827] p-6">
      
      {/* Chart */}
      <div className="h-62.5 w-62.5">
        <h2 className="text-xs font-medium text-white/70">Users by Role</h2>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Legend */}
      <div className="space-y-5">
        {data.map((item) => {
          const percentage = (
            (item.value / total) *
            100
          ).toFixed(1);

          return (
            <div
              key={item.name}
              className="flex items-start gap-3"
            >
              <div
                className="mt-2 h-3 w-3 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <div>
                <h4 className="text-xs font-medium text-white/80">
                  {item.name}
                </h4>

                <p className="text-sm font-semibold text-white/80">
                  {item.value.toLocaleString()}
                  <span className="ml-2 text-sm text-gray-400">
                    ({percentage}%)
                  </span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default PieCharts
