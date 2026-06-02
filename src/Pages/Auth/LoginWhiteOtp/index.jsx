import React, { useEffect, useRef, useState } from "react";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";
import { useDispatch } from "react-redux";
import { login } from "../../../Store/AuthSlice";

export default function LoginWithOtp({ phoneNumber, handlePageType }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [timer, setTimer] = useState(0);

  const inputsRef = useRef([]);
  const dispatch = useDispatch();

  /* ================= OTP HANDLERS ================= */

  const handleOtpChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  /* ================= TIMER ================= */

  useEffect(() => {
    let interval;

    if (resendDisabled && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    if (timer === 0) {
      setResendDisabled(false);
    }

    return () => clearInterval(interval);
  }, [timer, resendDisabled]);

  /* ================= VERIFY ================= */
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const code = otp.join("");

    if (!phoneNumber?.trim()) {
      notify("error", "Phone number not found");
      setLoading(false);
     
      return;
    }

    if (code.length !== 6) {
      notify("error", "Enter complete 6-digit code");
      setLoading(false);
     
      return;
    }

    const result = await FetchData("auth/login-otp", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ phoneNumber, code }),
    });

    if (!result.success) {
      notify("error", result.message);
      setOtp(["", "", "", "", "", ""]);
      setLoading(false);
      
      return;
    }

    notify("success", result.message);
    dispatch(login(result.data));
    setLoading(false);
    
  };

  /* ================= RESEND ================= */

  const resendCode = async () => {
    const result = await FetchData("auth/resend-code", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ phoneNumber }),
    });

    notify(result.success ? "success" : "error", result.message);

    if (result.success) {
      setOtp(["", "", "", "", "", ""]);
      setResendDisabled(true);
      setTimer(60);
    }
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  /* ================= UI ================= */

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-center mb-6 bg-linear-to-r from-indigo-500 to-teal-500 text-transparent bg-clip-text">
          Verify Your Number
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Phone Number */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Phone Number
            </label>
            <input
              type="text"
              readOnly
              value={phoneNumber}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-gray-100 text-gray-600"
            />
          </div>

          {/* OTP Boxes */}
          <div>
            <label className="text-sm text-gray-600 mb-2 block">
              Verification Code
            </label>

            <div className="flex justify-between">
              {otp.map((value, index) => (
                <input
                  key={index}
                  ref={(el) => (inputsRef.current[index] = el)}
                  type="text"
                  maxLength="1"
                  value={value}
                  onChange={(e) => handleOtpChange(e.target.value, index)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index)}
                  className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-xl bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              ))}
            </div>

            {/* Resend */}
            <button
              type="button"
              onClick={resendCode}
              disabled={resendDisabled}
              className={
                "mt-3 w-full py-2 rounded-xl text-white font-semibold transition " +
                (resendDisabled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-indigo-500 hover:bg-indigo-600")
              }
            >
              {resendDisabled
                ? `Wait (${formatTimer(timer)})`
                : "Resend Code"}
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-teal-500 text-white font-semibold hover:bg-teal-600 transition disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Login"}
          </button>

          {/* Wrong number */}
          <p
            onClick={() => handlePageType("first-step")}
            className="text-center text-sm text-teal-600 hover:text-teal-700 cursor-pointer"
          >
            Wrong number? Click here
          </p>

        </form>
      </div>
    </div>
  );
}
