import React, { useState } from 'react'
import FirstStep from './FirstStep';
import LoginWithOtp from './LoginWhiteOtp';
import LoginWithPass from './LoginWithPass';
import ForgetPass from './ForgetPass';
import { useLocation } from 'react-router-dom';

export default function Auth() {
  const [phoneNumber,setPhoneNumber]=useState('');
  const [pageType, setPageType] = useState(location?.state?.pageType || "first-step");
  const handlePageType=(page)=>setPageType(page)
  const handlePhoneNumber=(phoneNumber)=>setPhoneNumber(phoneNumber)

  const location = useLocation();


  
  return (
    <>
      {
        pageType=='first-step'? <FirstStep phoneNumber={phoneNumber} pageType={pageType} handlePageType={handlePageType} handlePhoneNumber={handlePhoneNumber}/> : 
        pageType=='otp' ? <LoginWithOtp phoneNumber={phoneNumber} handlePageType={handlePageType}/> :
        pageType=='password' ?  <LoginWithPass phoneNumber={phoneNumber}  handlePageType={handlePageType}/> : 
         <ForgetPass phoneNumber={phoneNumber} handlePageType={handlePageType}/>
         
      }
    </>
  )
}
