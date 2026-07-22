"use client"
import React,{useState} from 'react'
import { stateData } from '@/store/stateData';


function User() {
  const {userFormModal,SetuserFormModal,userUpdateForm,SetuserUpdateForm}=stateData()
 // const [showModal, setShowModal] = useState(false);
 // const [updateOpen,SetupdateOpen]=useState(false)

  const users = [
  {
    name: "Arjun Sharma",
    email: "arjun@example.com",
    role: "premium",
    joined: "Jun 12, 2024",
    status: "active",
    avatar: "A",
    color: "bg-purple-500",
  },
  {
    name: "Priya Patel",
    email: "priya@example.com",
    role: "regular",
    joined: "Jun 12, 2024",
    status: "active",
    avatar: "P",
    color: "bg-violet-500",
  },
  {
    name: "Rahul Verma",
    email: "rahul@example.com",
    role: "regular",
    joined: "Jun 11, 2024",
    status: "active",
    avatar: "R",
    color: "bg-indigo-500",
  },
  {
    name: "Sneha Iyer",
    email: "sneha@example.com",
    role: "premium",
    joined: "Jun 11, 2024",
    status: "active",
    avatar: "S",
    color: "bg-purple-600",
  },
  {
    name: "Dev Kumar",
    email: "dev@example.com",
    role: "regular",
    joined: "Jun 10, 2024",
    status: "inactive",
    avatar: "D",
    color: "bg-purple-700",
  },

];

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role:"regular",
    joinedAt: "",
    status: "active",
    isAdmin:false,
  });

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

    SetuserFormModal(false);

    setFormData({
      username: "",
      email: "",
      joinedAt: "",
      status: "Active",
    });
  };

  return (
    <div>
    {/* form modal */}
    <div className="p-0 ">
      
      {/* Modal for create user*/}
      {userFormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-2xl p-6 shadow-xl bg-[#111827]">
            
            {/* Header */}
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{userUpdateForm === true ? "Update User":"Add User"}</h2>

              <button
                onClick={() => {
                  SetuserFormModal(false)
                  SetuserUpdateForm(false)
                }}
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
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter username"
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6]"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-1 block text-sm font-medium text-white/80">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6]"
                  required
                />
              </div>

              {/*Role */}
               <div>
                <label className="mb-1 block text-sm font-medium text-white/80">
                  Role
                </label>
                <select
                  name="role"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50"
                >
                  <option value="regular">Regular</option>
                  <option value="premium">Premium</option>                 
                </select>
              </div>

              {/* Joined At */}
              <div>
                <label className="mb-1 block text-sm font-medium text-white/80">
                  Joined At
                </label>
                <input
                  type="date"
                  name="joinedAt"
                  value={formData.joinedAt}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] text-white/50"
                  required
                />
              </div>

              {/* Status */}
              <div>
                <label className="mb-1 block text-sm font-medium text-white/80">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50"
                >
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="blocked">Blocked</option>
                </select>
              </div>

              {/*For Admin */}
            {userUpdateForm ? <div >
          <label className="mb-1 block text-sm font-medium">
            Is Admin
          </label>
          <select
            name="isAdmin"
            value={String(formData.isAdmin)}
            onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#8B5CF6] bg-[#111827] text-white/50"
          >
            <option value="false">
              False
            </option>
            <option value="true">
              True
            </option>
          </select>
            </div>:""}

              {/* Footer */}
              <div className="flex justify-end gap-3 pt-3">
                
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#8B5CF6] px-4 py-2 text-white hover:rounded-3xl cursor-pointer"
                >
                  Add User
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>

    {/*Modal for update user */}

    {/* userList */}
    <div className='p-1 scrollbar  xl:overflow-y-scroll'>
     <div className="w-full h-screen rounded-xl border border-slate-800 bg-[#111827] p-2.5 xl:h-176">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg xl:text-xl font-semibold text-white/80">
          Users
        </h2>

        <button onClick={() => SetuserFormModal(true)} className="rounded-lg border border-slate-700 px-2 py-1 text-xs cursor-pointer text-slate-300 transition hover:bg-slate-800 xl:py-2">
          Add User
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-6 gap-4 border-b border-slate-800 pb-1.5 text-sm text-slate-400">
        <div>User</div>
        <div>Email</div>
        <div>Role</div>
        <div>Joined At</div>
        <div>Status</div>
        <div>Action</div>
      </div>

      {/* Rows */}
      <div className="mt-0">
        {users.map((user, index) => (
          <div
            key={index}
            className="grid grid-cols-6 items-center gap-4 py-2.5 xl:py-3 hover:bg-gray-800/20 transition-colors"
          >
            {/* User */}
            <div className="flex items-center gap-2">
              {/* <div
                className={`flex h-6 w-8 items-center justify-center rounded-full text-xs xl:text-sm font-semibold text-white ${user.color}`}
              >
                {user.avatar}
              </div> */}

              <span className="text-xs xl:text-sm text-slate-200">
                {user.name}
              </span>
            </div>

            {/* Email */}
            <div className="text-xs xl:text-sm text-slate-400">
              {user.email}
            </div>

            {/* Role */}
            <div>
              <span
                className={`rounded-full px-2 capitalize py-1 text-xs xl:text-sm  ${
                  user.role === "premium"
                    ? "text-green-400"
                    : "text-slate-300"
                }`}
              >
                {user.role}
              </span>
            </div>

            {/* Joined */}
            <div className="text-xs xl:text-sm text-slate-400">
              {user.joined}
            </div>

            {/* Status */}
            <div>
              <span
                className={`rounded-full capitalize px-2 py-1 text-xs xl:text-sm  ${
                  user.status === "active"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {user.status}
              </span>
            </div>

            {/* edit Link */}
              <div
               onClick={() => {
                SetuserFormModal(true)
                SetuserUpdateForm(true)
                }} className="text-xs xl:text-sm text-slate-400 ">
               <span className='bg-slate-800 p-1 rounded cursor-pointer hover:bg-slate-700 hover:text-white/70'>Update</span>
            </div>

          </div>
        ))}
      </div>
    </div>
    </div>

    </div>
  )
}

export default User
