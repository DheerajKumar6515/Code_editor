import React from 'react'


const MetricCard = ({ title, children }) => (
  <div className="flex-1 min-w-40 bg-[#111827]/40 border border-gray-800/80 rounded-xl p-3 flex flex-col justify-between">
    <h3 className="text-xs font-medium text-gray-400 mb-2">{title}</h3>
    <div className="flex flex-col justify-end h-full">
      {children}
    </div>
  </div>
);

function SystemOverview() {
  return (
   <div className="w-full bg-[#111827] p-3 rounded-xl border border-gray-900 mt-2">
      {/* Section Title */}
      <h2 className="text-xs font-semibold text-gray-200 mb-5">System Overview</h2>

      {/* Grid Layout (Flexbox with wrapping for responsiveness) */}
      <div className="flex flex-wrap gap-3">
        
        {/* 1. Server Status */}
        <MetricCard title="Server Status">
          <div className="flex items-center gap-2 text-emerald-500 font-medium text-xs">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            All Systems Operational
          </div>
        </MetricCard>

        {/* 2. Database */}
        <MetricCard title="Database">
          <div className="flex items-center gap-2 text-emerald-500 font-medium text-xs">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            Operational
          </div>
        </MetricCard>

        {/* 3. Storage */}
        <MetricCard title="Storage">
          <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
            <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '65%' }}></div>
          </div>
          <span className="text-xs text-gray-500">65% used</span>
        </MetricCard>

        {/* 4. API Usage */}
        <MetricCard title="API Usage">
          <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }}></div>
          </div>
          <span className="text-xs text-emerald-500 font-medium">72% of limit</span>
        </MetricCard>

        {/* 5. Active Contests */}
        <MetricCard title="Active Contests">
          <div className="text-sm text-gray-400">
            <span className="text-gray-200/80 font-semibold text-sm mr-1">3</span> Running
          </div>
        </MetricCard>

        
        {/* 6. Active Users (with inline Sparkline Chart) */}
        <MetricCard title="Active Users">
          <div className="flex items-end justify-between gap-4">
            <div className="text-sm text-gray-500 whitespace-nowrap">
              <span className="text-gray-200/80 font-semibold text-sm mr-1">8,432</span> online
            </div>
            {/* Smooth SVG Sparkline */}
            <div className="w-24 h-8 overflow-visible relative bottom-1">
              <svg viewBox="0 0 100 30" className="w-full h-full">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Area Fill */}
                <path
                  d="M 0 25 Q 15 5 30 20 T 60 15 T 85 5 L 100 15 L 100 30 L 0 30 Z"
                  fill="url(#chartGradient)"
                />
                {/* Line */}
                <path
                  d="M 0 25 Q 15 5 30 20 T 60 15 T 85 5 L 100 15"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </MetricCard>

      </div>
    </div>
  )
}

export default SystemOverview
