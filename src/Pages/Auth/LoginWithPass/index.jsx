import React from 'react'

export default function LoginWithPass({phoneNumber,handlePageType}) {
  return (
    <div>
      <form >
        <input type="text" placeholder='enter your phone number' readOnly value={phoneNumber} />
        <input type="text" placeholder='enter your password' value={password}  />
      </form>
    </div>
  )
}
