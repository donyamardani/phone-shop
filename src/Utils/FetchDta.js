const FetchData=async(url,options={})=>{
try {
    const res=await fetch(import.meta.env.VITE_BASE_URL+url,options)
    const data=await res.json()
    if(!res.ok){
        return(
            {
                success:false,
                message:data?.message || 'request faild',
                statuse:res?.statuse,
            }
        )
    }
    return data
} catch (error) {
    console.log('fetchdata error',error)
    return {
        success:false,
        message:'network error'
    }
}
}
export default FetchData