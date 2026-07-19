import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../../Store/AuthSlice";
import FetchData from "../../Utils/FetchData";
import notify from "../../Utils/Notify";


export default function Profile() {
  const { user, token } = useSelector((state) => state.auth);

  const [fullName, setFullName] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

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
    <div dir="rtl" className="min-h-screen bg-[#F7F4EC] px-4 py-10 flex items-center justify-center">
      <div className="w-full max-w-xl bg-white shadow-xl border border-gray-100 rounded-2xl p-6 sm:p-8 space-y-10">

        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#132242]">
            تنظیمات حساب کاربری
          </h1>
          <p className="text-sm text-gray-500 mt-1">اطلاعات و رمز عبور خود را از این‌جا مدیریت کنید</p>
        </div>

        {/* فرم بروزرسانی نام */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <h2 className="text-lg font-semibold text-gray-700 border-r-4 border-[#C99A44] pr-3">
            بروزرسانی پروفایل
          </h2>

          <div>
            <label className="text-sm text-gray-600">نام و نام خانوادگی</label>
            <input
              type="text"
              className="w-full mt-1 px-4 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-[#C99A44] outline-none"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="نام خود را وارد کنید"
            />
          </div>
          <div className="relative">
            <label className="text-sm text-gray-600">شماره موبایل</label>
            <input
              type="text"
              readOnly
              dir="ltr"
              value={user?.phoneNumber || ""}
              className="w-full mt-1 px-4 py-2 rounded-xl border border-gray-300 bg-gray-100 text-gray-600 text-center"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-[#132242] hover:bg-[#0B1526] text-white font-semibold transition disabled:opacity-50"
          >
            {loading ? "در حال بروزرسانی..." : "بروزرسانی اطلاعات"}
          </button>
        </form>

        {/* فرم تغییر رمز */}
        <form onSubmit={handleChangePass} className="space-y-5">
          <h2 className="text-lg font-semibold text-gray-700 border-r-4 border-[#C99A44] pr-3">
            تغییر رمز عبور
          </h2>

          <div>
            <label className="text-sm text-gray-600">رمز عبور فعلی</label>
            <input
              type="password"
              className="w-full mt-1 px-4 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-[#C99A44] outline-none"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">رمز عبور جدید</label>
            <input
              type="password"
              className="w-full mt-1 px-4 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-[#C99A44] outline-none"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-[#C99A44] hover:bg-[#B3852F] text-white font-semibold transition disabled:opacity-50"
          >
            {loading ? "در حال تغییر..." : "تغییر رمز عبور"}
          </button>
        </form>

      </div>
    </div>
  );
}