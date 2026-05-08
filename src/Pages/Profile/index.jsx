import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../../Store/AuthSlice";
import FetchData from "../../Utils/FetchDta";
import notify from "../../Utils/Notify";
import { useNavigate } from "react-router-dom";
import { FiEdit2 } from "react-icons/fi";


export default function Profile() {
  const { user, token } = useSelector((state) => state.auth);

  const [fullName, setFullName] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate=useNavigate()

  
  useEffect(() => {
    if (user) setFullName(user.fullName || "");
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await FetchData(`users/${user._id}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ fullName }),
    });

    if (result.success) {
      notify("success", result.message);
      dispatch(updateUser(result.data));
    } else {
      notify("error", result.message);
    }

    setLoading(false);
  };

  const handleChangePass = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await FetchData("users/change-password", {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ oldPassword, newPassword }),
    });

    if (result.success) {
      notify("success", result.message);
      setOldPassword("");
      setNewPassword("");
    } else {
      notify("error", result.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 flex items-center justify-center">
      <div className="w-full max-w-xl bg-white/70 backdrop-blur-xl shadow-xl border border-gray-200 rounded-2xl p-8 space-y-10">

       
        <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
          Profile Settings
        </h1>

        {/* change and update user form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <h2 className="text-lg font-semibold text-gray-700">Update Profile</h2>

          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              className="w-full mt-1 px-4 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div className="relative">
            <label className="text-sm text-gray-600">Phone Number</label>
          
            <input
              type="text"
              readOnly
              value={user?.phoneNumber || ""}
              className="w-full mt-1 px-4 py-2 pr-12 rounded-xl border border-gray-300 bg-gray-100 text-gray-600"
            />
          
            <button
              type="button"
              onClick={()=>navigate("/auth", { state: { pageType: "first-step" } })}
              className="absolute right-3 top-9.5 text-gray-500 hover:text-indigo-600 transition"
            >
              <FiEdit2 size={18} />
            </button>
          </div>


          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold transition disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Information"}
          </button>
        </form>

        {/* change password form */}
        <form onSubmit={handleChangePass} className="space-y-5">
          <h2 className="text-lg font-semibold text-gray-700">Change Password</h2>

          <div>
            <label className="text-sm text-gray-600">Old Password</label>
            <input
              type="password"
              className="w-full mt-1 px-4 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-teal-500 outline-none"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">New Password</label>
            <input
              type="password"
              className="w-full mt-1 px-4 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-teal-500 outline-none"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-semibold transition disabled:opacity-50"
          >
            {loading ? "Changing..." : "Change Password"}
          </button>
        </form>

      </div>
    </div>
  );
}
