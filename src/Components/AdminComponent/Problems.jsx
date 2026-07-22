"use client"
import React, { useState } from 'react'
import { stateData } from '@/store/stateData';

function Problems() {
  const {problemFormModal,SetproblemFormModal}=stateData()
 // const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    acceptance: "",
    difficulty: "Easy",
    frequency: "High",
    tags: "",
    status: "Unsolved",
    topic: "",
    question: "",
    exampleInput: "",
    exampleTarget: "",
    exampleOutput: "",
    exampleExplanation: "",
    constraints: "",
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

    const newProblem = {
      title: formData.title,
      acceptance: formData.acceptance,
      difficulty: formData.difficulty,
      frequency: formData.frequency,
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim()),
      status: formData.status,
      topic: formData.topic,
      question: formData.question,
      examples: [
        {
          input: formData.exampleInput,
          target: formData.exampleTarget,
          output: formData.exampleOutput,
          explanation: formData.exampleExplanation,
        },
      ],
      constraints: formData.constraints
        .split("\n")
        .filter(Boolean),
    };

    console.log(newProblem);

    // API Call Here

    SetproblemFormModal(false);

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
        {problemFormModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-120 rounded-2xl p-4 shadow-xl bg-[#111827]">

              {/* Header */}
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg text-white/70 font-semibold">Add Problem</h2>

                <button
                  onClick={() => SetproblemFormModal(false)}
                  className="text-gray-500 hover:text-gray-200 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">

                <div className='grid grid-cols-2 gap-2 mb-1'>

                  {/* Title */}
                  <div>
                    <label className="mb-1 block text-sm font-medium text-white/80">
                      Title
                    </label>
                    <input
                      name="title"
                      placeholder="Problem Title"
                      value={formData.title || ""}
                      onChange={handleChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] text-white/50"
                      required
                    />
                  </div>

                  {/* Acceptance */}
                  <div>
                    <label className="mb-1 block text-sm font-medium text-white/80">
                      Acceptance
                    </label>
                    <input
                      name="acceptance"
                      placeholder="Acceptance (49.5%)"
                      value={formData.acceptance || ""}
                      onChange={handleChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] text-white/50"
                      required
                    />
                  </div>

                </div>

                <div className='grid grid-cols-2 gap-2 mb-1'>

                  {/* Difficulty */}
                  <div>
                    <label className="mb-1 block text-sm font-medium text-white/80">
                      Difficulty
                    </label>
                    <select
                      name="difficulty"
                      value={formData.difficulty || ""}
                      onChange={handleChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50"
                    >
                      <option>Easy</option>
                      <option>Medium</option>
                      <option>Hard</option>
                    </select>
                  </div>

                  {/* Frequency */}
                  <div>
                    <label className="mb-1 block text-sm font-medium text-white/80">
                      Frequency
                    </label>
                    <select
                      name="frequency"
                      value={formData.frequency || ""}
                      onChange={handleChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50"
                    >
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>

                </div>

                <div className='grid grid-cols-2 gap-2 mb-1'>

                  {/* Tags */}
                  <div>
                    <label className="mb-1 block text-sm font-medium text-white/80">
                      Tags
                    </label>
                    <input
                      name="tags"
                      placeholder="Array, Hash Table"
                      value={formData.tags || ""}
                      onChange={handleChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] text-white/50"
                      required
                    />
                  </div>

                  {/* Topics */}
                  <div>
                    <label className="mb-1 block text-sm font-medium text-white/80">
                      Topics
                    </label>
                    <input
                      name="topic"
                      placeholder="Topic"
                      value={formData.topic || ""}
                      onChange={handleChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] text-white/50"
                      required
                    />
                  </div>

                </div>

                {/* Status */}
                <div className='mb-0.5'>
                  <label className="mb-1 block text-sm font-medium text-white/80">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50"
                  >
                    <option>Unsolved</option>
                    <option>Solved</option>
                  </select>
                </div>

                {/* Question */}
                <div className='mb-0'>
                  <label className="mb-1 block text-sm font-medium text-white/80">
                    Question
                  </label>
                  <textarea
                    name="question"
                    placeholder="Question"
                    rows={1}
                    value={formData.question || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] text-white/50"
                    required
                  />
                </div>

                {/*Example */}
                <div className='mb-0'>
                  <label className="mb-1 block text-sm font-medium text-white/80">Example</label>

                  <div className='grid grid-cols-2 gap-2'>
                    <input
                      name="exampleInput"
                      placeholder="Input"
                      value={formData.exampleInput || ""}
                      onChange={handleChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50 mb-2"
                    />

                    <input
                      name="exampleTarget"
                      placeholder="Target"
                      value={formData.exampleTarget || ""}
                      onChange={handleChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50 mb-2"
                    />

                  </div>

                  <input
                    name="exampleOutput"
                    placeholder="Output"
                    value={formData.exampleOutput || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50 mb-2"
                  />

                  <textarea
                    name="exampleExplanation"
                    placeholder="Explanation"
                    rows={1}
                    value={formData.exampleExplanation || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50 "
                  />

                </div>

                {/* Constraints */}
                <div className='mb-1.5'>
                  <label className="mb-0 block text-sm font-medium text-white/80">
                    Constraints
                  </label>
                  <textarea
                    name="constraints"
                    placeholder="One constraint per line"
                    rows={2}
                    value={formData.constraints || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] text-white/50"
                    required
                  />
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 pt-0">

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
              <button onClick={() => SetproblemFormModal(true)} className="px-2 py-1 xl:py-2 text-xs font-medium text-gray-300 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-lg transition-colors cursor-pointer">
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
