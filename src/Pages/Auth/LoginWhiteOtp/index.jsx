import React, { useEffect, useState } from "react";
import notify from "../../../Utils/Notify";
import FetchData from "../../../Utils/FetchDta";
import { useDispatch } from "react-redux";
import { login } from "../../../Store/AuthSlice";

export default function LoginWithOtp({ phoneNumber, handlePageType }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(120);
  const [resendDisabled, setResendDisabled] = useState(true);
  const dispatch = useDispatch();

  // timer logic
  useEffect(() => {
    let countDown;
    if (resendDisabled && timer > 0) {
      countDown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendDisabled(false);
    }
    return () => clearInterval(countDown);
  }, [resendDisabled, timer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!phoneNumber.trim()) {
      notify("error", "Please enter your phone number");
      return;
    }

    const result = await FetchData("auth/login-otp", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ phoneNumber, code }),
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

  const resendCode = async () => {
    const result = await FetchData("auth/resend-code", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ phoneNumber }),
    });
    notify(result.success ? "success" : "error", result.message);
    setCode("");
    setResendDisabled(true);
    setTimer(120);
  };

  const formatTimer = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md backdrop-blur-lg bg-white/80 border border-gray-200 rounded-2xl shadow-xl p-8">
        <h2 className="text-center text-2xl font-bold mb-6 bg-liner-to-r from-teal-500 to-indigo-500 bg-clip-text text-transparent">
          Verify Your Number
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Phone Number (read only) */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Phone Number
            </label>
            <input
              type="text"
              readOnly
              value={phoneNumber}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl bg-gray-100 text-gray-700 cursor-not-allowed"
            />
          </div>

          {/* OTP Code */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Enter OTP Code
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              placeholder="Enter the 6-digit code"
            />
          </div>

          {/* Resend Button + Timer */}
          <div className="flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={resendCode}
              disabled={resendDisabled}
              className={`${
                resendDisabled
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-teal-600 hover:text-teal-700"
              } font-semibold transition`}
            >
              Resend Code
            </button>

            {resendDisabled && (
              <p className="text-gray-500">Resend in {formatTimer(timer)}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !code}
            className="w-full py-2 rounded-xl bg-teal-500 text-white font-semibold hover:bg-teal-600 active:scale-[.97] transition disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Submit"}
          </button>

          {/* Wrong number link */}
          <p
            onClick={() => handlePageType("first-step")}
            className="text-center text-sm text-teal-600 hover:text-teal-700 cursor-pointer mt-3"
          >
            Wrong number? Click here
          </p>
        </form>
      </div>
    </div>
  );
}
