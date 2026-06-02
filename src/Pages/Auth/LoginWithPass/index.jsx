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
      notify("error", "Phone number is missing");
      setLoading(false);
      return;
    }

    if (!password.trim()) {
      notify("error", "Password is missing");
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
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md backdrop-blur-lg bg-white/80 border border-gray-200 rounded-2xl shadow-xl p-8">
        
        <h2 className="text-center text-2xl font-bold mb-6 bg-linear-to-r from-teal-500 to-indigo-500 bg-clip-text text-transparent">
          Login With Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Phone */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Phone Number
            </label>
            <input
              type="text"
              readOnly
              value={phoneNumber}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl bg-gray-100 text-gray-600 cursor-not-allowed"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !password.trim()}
            className="w-full py-2 rounded-xl bg-teal-500 text-white font-semibold hover:bg-teal-600 active:scale-[.97] transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Forget Password */}
          <p
            onClick={() => handlePageType("forget-pass")}
            className="text-center text-sm text-teal-600 hover:text-teal-700 cursor-pointer mt-3"
          >
            Forgot password? Click here
          </p>
        </form>
      </div>
    </div>
  );
}
