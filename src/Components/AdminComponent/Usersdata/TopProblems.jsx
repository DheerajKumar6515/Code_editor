import React from 'react'

function TopProblems() {

    const problems = [
    { name: "Two Sum", submissions: "45,289", acceptance: "53.2%" },
    { name: "Valid Parentheses", submissions: "38,765", acceptance: "65.7%" },
    { name: "Merge Intervals", submissions: "32,112", acceptance: "48.9%" },
    { name: "Reverse Linked List", submissions: "28,993", acceptance: "61.3%" },
    { name: "Binary Tree Inorder Traversal", submissions: "26,542", acceptance: "57.8%" },
  ];

  return (
    <div className="h-auto bg-transparent p-0 flex justify-center items-start">
      <div className="w-full h-84 bg-[#111827] rounded-xl border border-gray-800 p-3 shadow-2xl">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xs font-semibold text-gray-100">Top Problems</h2>
          <button className="px-2 py-1 text-xs font-medium text-gray-300 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-lg transition-colors cursor-pointer">
            View All
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-xs border-b border-gray-800">
                <th className="pb-2 font-medium">Problem</th>
                <th className="pb-2 font-medium">Submissions</th>
                <th className="pb-2 font-medium text-right">Acceptance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {problems.map((problem, index) => (
                <tr key={index} className="group hover:bg-gray-800/20 transition-colors">
                  <td className="py-1 text-gray-200 text-xs font-medium cursor-pointer">
                    {problem.name}
                  </td>
                  <td className="py-4 text-gray-400 text-xs">
                    {problem.submissions}
                  </td>
                  <td className="py-4 text-gray-400 text-xs text-right">
                    {problem.acceptance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default TopProblems
