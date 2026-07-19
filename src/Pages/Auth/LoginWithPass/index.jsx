import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../../Store/AuthSlice";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";

export default function LoginWithPass({ phoneNumber, handlePageType }) {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!phoneNumber.trim()) {
      notify("error", "شماره موبایل یافت نشد");
      setLoading(false);
      return;
    }

    if (!password.trim()) {
      notify("error", "رمز عبور را وارد کنید");
      setLoading(false);
      return;
    }

    const result = await FetchData("auth/login-password", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ phoneNumber, password }),
    });

    if (!result.success) {
      notify("error", result.message);
      setLoading(false);
      return;
    }

    notify("success", result.message);
    dispatch(login(result.data));
    setLoading(false);
  };

  return (
    <div dir="rtl" className="min-h-screen flex items-center justify-center bg-[#F7F4EC] px-4">
      <div className="w-full max-w-md bg-white border border-gray-100 rounded-2xl shadow-xl p-6 sm:p-8">

        <h2 className="text-center text-xl sm:text-2xl font-bold mb-6 text-[#132242]">
          ورود با رمز عبور
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm text-gray-600 mb-1">
              شماره موبایل
            </label>
            <input
              type="text"
              readOnly
              dir="ltr"
              value={phoneNumber}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl bg-gray-100 text-gray-600 text-center cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">
              رمز عبور
            </label>
            <input
              type="password"
              placeholder="رمز عبور خود را وارد کنید"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C99A44] transition"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading || !password.trim()}
            className="w-full py-2 rounded-xl bg-[#132242] text-white font-semibold hover:bg-[#0B1526] active:scale-[.98] transition disabled:opacity-60"
          >
            {loading ? "در حال ورود..." : "ورود"}
          </button>

          <p
            onClick={() => handlePageType("forget-pass")}
            className="text-center text-sm text-[#C99A44] hover:text-[#B3852F] cursor-pointer mt-3"
          >
            رمز عبور را فراموش کرده‌اید؟
          </p>
        </form>
      </div>
    </div>
  );
}