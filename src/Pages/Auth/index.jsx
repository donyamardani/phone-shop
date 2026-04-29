import React, { useState } from 'react'
import FirstStep from './FirstStep';
import LoginWithOtp from './LoginWhiteOtp';
import LoginWithPass from './LoginWithPass';
import ForgetPass from './ForgetPass';

export default function Auth() {
  const [phoneNumber,setPhoneNumber]=useState('');
  const [pageType,setPageType]=useState('firstStep')
  const handlePageType=(page)=>setPageType(page)
  const handlePhoneNumber=(phoneNumber)=>setPhoneNumber(phoneNumber)
  
  return (
    <>
      {
        pageType=='firstStep'? <FirstStep phoneNumber={phoneNumber} pageType={pageType} handlePageType={handlePageType} handlePhoneNumber={handlePhoneNumber}/> : 
        pageType=='otp' ? <LoginWithOtp phoneNumber={phoneNumber} pageType={pageType} handlePageType={handlePageType}/> :
        pageType=='password' ?  <LoginWithPass phoneNumber={phoneNumber} pageType={pageType} handlePageType={handlePageType}/> : 
         <ForgetPass phoneNumber={phoneNumber}/>
      }
    </>
  )
}
