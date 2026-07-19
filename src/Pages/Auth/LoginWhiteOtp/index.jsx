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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const code = otp.join("");

    if (!phoneNumber?.trim()) {
      notify("error", "شماره موبایل یافت نشد");
      setLoading(false);
      return;
    }

    if (code.length !== 6) {
      notify("error", "کد ۶ رقمی را کامل وارد کنید");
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

  return (
    <div dir="rtl" className="min-h-screen flex items-center justify-center bg-[#F7F4EC] px-4">
      <div className="w-full max-w-md bg-white border border-gray-100 rounded-2xl shadow-xl p-6 sm:p-8">

        <h2 className="text-xl sm:text-2xl font-bold text-center mb-6 text-[#132242]">
          تأیید شماره موبایل
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              شماره موبایل
            </label>
            <input
              type="text"
              readOnly
              dir="ltr"
              value={phoneNumber}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-gray-100 text-gray-600 text-center"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-2 block">
              کد تأیید
            </label>

            <div className="flex justify-between" dir="ltr">
              {otp.map((value, index) => (
                <input
                  key={index}
                  ref={(el) => (inputsRef.current[index] = el)}
                  type="text"
                  maxLength="1"
                  value={value}
                  onChange={(e) => handleOtpChange(e.target.value, index)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index)}
                  className="w-10 h-12 sm:w-12 sm:h-12 text-center text-xl font-semibold border border-gray-300 rounded-xl bg-white focus:ring-2 focus:ring-[#C99A44] outline-none"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={resendCode}
              disabled={resendDisabled}
              className={
                "mt-3 w-full py-2 rounded-xl text-white font-semibold transition " +
                (resendDisabled
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-[#132242] hover:bg-[#0B1526]")
              }
            >
              {resendDisabled ? `منتظر بمانید (${formatTimer(timer)})` : "ارسال مجدد کد"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-[#C99A44] text-white font-semibold hover:bg-[#B3852F] transition disabled:opacity-50"
          >
            {loading ? "در حال ورود..." : "ورود"}
          </button>

          <p
            onClick={() => handlePageType("first-step")}
            className="text-center text-sm text-[#C99A44] hover:text-[#B3852F] cursor-pointer"
          >
            شماره اشتباه است؟ اینجا کلیک کنید
          </p>

        </form>
      </div>
    </div>
  );
}