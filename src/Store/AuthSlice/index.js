import { createSlice } from "@reduxjs/toolkit";
const initialState={
    token: localStorage.getItem("token") || null,
    user:null,
    

}
const authSlice=createSlice({
    name:'authSlice',
    initialState,
    reducers:{
        login:(state,action)=>{
         state.token=action.payload.token
         state.user=action.payload.user
         localStorage.setItem("token", action.payload.token)
        },
        logout:(state)=>{
            state.token=null
            state.user=null
            localStorage.removeItem("token")
        },
        updateUser:(state,action)=>{
            state.user=action.payload
        }
    }
})

export default authSlice.reducer
export const {login,logout,updateUser}=authSlice.actions