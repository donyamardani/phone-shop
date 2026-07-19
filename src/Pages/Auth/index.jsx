import React, { useState } from 'react'
import FirstStep from './FirstStep';
import LoginWithOtp from './LoginWhiteOtp';
import LoginWithPass from './LoginWithPass';
import ForgetPass from './ForgetPass';

export default function Auth() {

  const [phoneNumber, setPhoneNumber] = useState('');
  const [pageType, setPageType] = useState("first-step");
  const handlePageType = (page) => setPageType(page)
  const handlePhoneNumber = (phoneNumber) => setPhoneNumber(phoneNumber)

  return (
    <div dir="rtl" className="text-right">
      {
        pageType == 'first-step' ? <FirstStep phoneNumber={phoneNumber} pageType={pageType} handlePageType={handlePageType} handlePhoneNumber={handlePhoneNumber} /> :
        pageType == 'otp' ? <LoginWithOtp phoneNumber={phoneNumber} handlePageType={handlePageType} /> :
        pageType == 'password' ? <LoginWithPass phoneNumber={phoneNumber} handlePageType={handlePageType} /> :
        <ForgetPass phoneNumber={phoneNumber} handlePageType={handlePageType} />
      }
    </div>
  )
}