import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function ProfilePage() {
  const { user, updateUserProfile } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    qualification: '',
    state: '',
    age: 24
  })

  if (!user) return null

  const handleEditClick = () => {
    setFormData({
      name: user.name,
      qualification: user.qualification,
      state: user.state,
      age: user.age || 24
    })
    setIsEditing(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    updateUserProfile({
      name: formData.name,
      qualification: formData.qualification,
      state: formData.state,
      age: Number(formData.age)
    })
    setIsEditing(false)
  }

  const qualifications = ['10th', '12th', 'Graduate', 'B.Tech', 'M.Tech', 'Post Graduate']
  const states = [
    'All States', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Delhi',
    'Gujarat', 'Karnataka', 'Maharashtra', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana'
  ]

  return (
    <div className="space-y-6">
      {/* Title & Path */}
      <div>
        <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1">
          <span>Home</span> <span className="text-[9px]">&#9656;</span> <span className="text-blue-600">Profile</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-800">
          My Profile
        </h1>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Avatar Card */}
          <div className="md:col-span-4 flex flex-col items-center space-y-4 border-r border-slate-100 pr-0 md:pr-8 py-4">
            <div className="w-28 h-28 rounded-full bg-emerald-100 border-2 border-emerald-200 text-emerald-800 flex items-center justify-center font-bold text-3xl font-heading shadow-md">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            
            {!isEditing && (
              <button 
                onClick={handleEditClick}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-blue-500/15"
              >
                Edit Profile
              </button>
            )}
          </div>

          {/* Right Side: Details / Edit Form */}
          <div className="md:col-span-8">
            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Age</label>
                    <input
                      type="number"
                      required
                      min="15"
                      max="100"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Qualification</label>
                    <select
                      value={formData.qualification}
                      onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500"
                    >
                      {qualifications.map((q) => (
                        <option key={q} value={q}>{q}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">State</label>
                    <select
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500"
                    >
                      {states.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 border border-slate-250 text-slate-500 hover:bg-slate-50 text-xs font-bold rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-emerald-500/10"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-xs">
                
                <div className="p-3 bg-slate-50/50 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider block mb-1 uppercase">Full Name</span>
                  <span className="font-bold text-slate-700">{user.name}</span>
                </div>

                <div className="p-3 bg-slate-50/50 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider block mb-1 uppercase">Age</span>
                  <span className="font-bold text-slate-700">{user.age || 24} years</span>
                </div>

                <div className="p-3 bg-slate-50/50 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider block mb-1 uppercase">Email</span>
                  <span className="font-bold text-slate-700">{user.email}</span>
                </div>

                <div className="p-3 bg-slate-50/50 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider block mb-1 uppercase">Mobile Number</span>
                  <span className="font-bold text-slate-700">{user.mobile}</span>
                </div>

                <div className="p-3 bg-slate-50/50 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider block mb-1 uppercase">Qualification</span>
                  <span className="font-bold text-slate-700">{user.qualification}</span>
                </div>

                <div className="p-3 bg-slate-50/50 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider block mb-1 uppercase">State</span>
                  <span className="font-bold text-slate-700">{user.state}</span>
                </div>

                <div className="p-3 bg-slate-50/50 rounded-xl col-span-1 sm:col-span-2">
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider block mb-1 uppercase">Member Since</span>
                  <span className="font-bold text-slate-700">{user.memberSince}</span>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
