import React from "react";
import FetchData from "../../../Utils/FetchData";
import notify from "../../../Utils/Notify";

export default function FirstStep({
  handlePageType,
  phoneNumber,
  handlePhoneNumber,
}) {
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phoneNumber.trim()) {
      notify("error", "لطفاً شماره موبایل خود را وارد کنید.");
      return;
    }

    const result = await FetchData("auth", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ phoneNumber }),
    });

    if (!result.success) {
      notify("error", result.message);
      return;
    }

    handlePageType(result.data.passwordExist ? "password" : "otp");
  };

  return (
    <div dir="rtl" className="min-h-screen flex items-center justify-center bg-[#F7F4EC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-100">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#132242]">
            خوش آمدید!
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            برای ادامه، شماره موبایل خود را وارد کنید.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="phoneNumber" className="sr-only">
              شماره موبایل
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              autoComplete="tel"
              required
              dir="ltr"
              value={phoneNumber}
              onChange={(e) => handlePhoneNumber(e.target.value)}
              className="w-full px-3 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 text-center rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C99A44] focus:border-[#C99A44] transition sm:text-sm"
              placeholder="09xxxxxxxxx"
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 rounded-xl text-white font-semibold bg-[#132242] hover:bg-[#0B1526] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C99A44] transition duration-150 ease-in-out"
            >
              ورود یا ثبت‌نام
            </button>
          </div>

          <div className="text-sm text-center">
            <span
              onClick={() => handlePageType("forget-pass")}
              className="font-medium text-[#C99A44] hover:text-[#B3852F] cursor-pointer"
            >
              رمز عبور را فراموش کرده‌اید؟
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}