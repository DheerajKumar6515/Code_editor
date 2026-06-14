"use client"
import React,{useState} from 'react'

function Problems() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    problemName: "",
    submissions: "",
    acceptance: "",
  });
  

  const problems = [
    { name: "Two Sum", submissions: "45,289", acceptance: "53.2%" },
    { name: "Valid Parentheses", submissions: "38,765", acceptance: "65.7%" },
    { name: "Merge Intervals", submissions: "32,112", acceptance: "48.9%" },
    { name: "Reverse Linked List", submissions: "28,993", acceptance: "61.3%" },
    { name: "Binary Tree Inorder Traversal", submissions: "26,542", acceptance: "57.8%" },
  ];

 
    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
  
      console.log(formData);
  
      // API Call Here
  
      setShowModal(false);
  
      setFormData({
        problemName: "",
        submissions: "",
        acceptance: "",
      });
    };

  return (
    <div>
       {/* show problem modal */}
       <div className="p-0 ">
      
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-2xl p-6 shadow-xl bg-[#111827]">
            
            {/* Header */}
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg text-white/70 font-semibold">Add Problem</h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-200 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Username */}
              <div>
                <label className="mb-1 block text-sm font-medium text-white/80">
                  ProblemName
                </label>
                <input
                  type="text"
                  name="problemName"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter problem name..."
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6]"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-1 block text-sm font-medium text-white/80">
                  Submissions
                </label>
                <input
                  type="number"
                  name="submissions"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter submissions..."
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6]"
                  required
                />
              </div>

              {/* Joined At */}
              <div>
                <label className="mb-1 block text-sm font-medium text-white/80">
                  Acceptance
                </label>
                <input
                  type="number"
                  name="acceptance"
                  value={formData.joinedAt}
                  onChange={handleChange}
                  placeholder='Enter acceptance..'
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] text-white/50"
                  required
                />
              </div>

              {/* Status */}
              {/* <div>
                <label className="mb-1 block text-sm font-medium text-white/80">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50"
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Blocked">Blocked</option>
                </select>
              </div> */}

              {/* Footer */}
              <div className="flex justify-end gap-3 pt-3">
                
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#8B5CF6] px-4 py-2 text-white hover:rounded-3xl cursor-pointer"
                >
                  Add
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
       
     {/* list of problems */}
    <div className='p-1 '>
      <div className="h-auto bg-transparent p-0 flex justify-center items-start">
      <div className="w-full h-screen bg-[#111827] rounded-xl border border-gray-800 p-3 shadow-2xl scrollbar xl:h-176 xl:overflow-y-scroll">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xs xl:text-xl font-semibold text-gray-100">Problems</h2>
          <button onClick={() => setShowModal(true)} className="px-2 py-1 xl:py-2 text-xs font-medium text-gray-300 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-lg transition-colors cursor-pointer">
            Add Problems
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-xs xl:text-sm border-b border-gray-800">
                <th className="pb-2 font-medium">Problem</th>
                <th className="pb-2 font-medium">Submissions</th>
                <th className="pb-2 font-medium text-right">Acceptance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {problems.map((problem, index) => (
                <tr key={index} className="group hover:bg-gray-800/20 transition-colors">
                  <td className="py-1 text-gray-200 text-xs xl:text-sm  cursor-pointer">
                    {problem.name}
                  </td>
                  <td className="py-3 text-gray-400 text-xs ">
                    {problem.submissions}
                  </td>
                  <td className="py-3 text-gray-400 text-xs text-right">
                    {problem.acceptance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </div>

    </div>
  )
}

export default Problems
