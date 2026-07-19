import React, { useEffect, useRef, useState } from "react";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";

export default function ForgetPass({ handlePageType }) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [timer, setTimer] = useState(0);

  const inputsRef = useRef([]);

  const handleOtpChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  useEffect(() => {
    let countdown;
    if (resendDisabled && timer > 0) {
      countdown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendDisabled(false);
    }
    return () => clearInterval(countdown);
  }, [resendDisabled, timer]);

  const sendCode = async () => {
    if (!phoneNumber.trim()) {
      notify("error", "ابتدا شماره موبایل خود را وارد کنید.");
      return;
    }
    const result = await FetchData("auth/resend-code", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ phoneNumber }),
    });
    notify(result.success ? "success" : "error", result.message);
    setOtp(["", "", "", "", "", ""]);
    setResendDisabled(true);
    setTimer(120);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const code = otp.join("");

    if (!phoneNumber.trim()) {
      notify("error", "لطفاً شماره موبایل خود را وارد کنید.");
      setLoading(false);
      return;
    }
    if (code.length !== 6) {
      notify("error", "لطفاً کد ۶ رقمی را کامل وارد کنید.");
      setLoading(false);
      return;
    }
    if (!newPassword.trim()) {
      notify("error", "لطفاً رمز عبور جدید را وارد کنید.");
      setLoading(false);
      return;
    }

    const result = await FetchData("auth/forget-password", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ phoneNumber, code, newPassword }),
    });

    if (!result.success) {
      notify("error", result.message);
      setOtp(["", "", "", "", "", ""]);
      setLoading(false);
      return;
    }

    notify("success", result.message);
    handlePageType("first-step");
    setLoading(false);
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  };

  return (
    <div dir="rtl" className="min-h-screen flex items-center justify-center bg-[#F7F4EC] px-4">
      <div className="w-full max-w-md bg-white border border-gray-100 rounded-2xl shadow-xl p-6 sm:p-8">

        <h2 className="text-xl sm:text-2xl font-bold text-center mb-6 text-[#132242]">
          بازیابی رمز عبور
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              شماره موبایل
            </label>
            <input
              type="text"
              dir="ltr"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-gray-50 text-center focus:ring-2 focus:ring-[#C99A44] outline-none"
              placeholder="09xxxxxxxxx"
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
              onClick={sendCode}
              disabled={resendDisabled || !phoneNumber.trim()}
              className={
                "mt-3 w-full py-2 rounded-xl text-white font-semibold transition " +
                (resendDisabled
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-[#132242] hover:bg-[#0B1526]")
              }
            >
              {resendDisabled ? `منتظر بمانید (${formatTimer(timer)})` : "ارسال کد"}
            </button>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              رمز عبور جدید
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-[#C99A44] outline-none"
              placeholder="رمز عبور جدید را وارد کنید"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-[#C99A44] text-white font-semibold hover:bg-[#B3852F] transition disabled:opacity-50"
          >
            {loading ? "در حال ثبت..." : "بازنشانی رمز عبور"}
          </button>

          <p
            onClick={() => handlePageType("first-step")}
            className="text-center text-sm text-[#C99A44] hover:text-[#B3852F] cursor-pointer"
          >
            بازگشت به مرحله قبل
          </p>
        </form>
      </div>
    </div>
  );
}