import React, { useEffect, useState } from 'react'
import { CgProfile } from 'react-icons/cg'
import { FaCartPlus } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logout} from '../../Store/AuthSlice'
import FetchData from '../../Utils/FetchData'

export default function Navbare() {
    const {token}=useSelector((state)=> state.auth)
    const dispatch=useDispatch()
    const cartLength=useSelector((state)=> state.cart.items).length
    const navigate=useNavigate()
    const [searchInp,setSearchInp]=useState('')
    const [searchResult,setSearchResult]=useState(null);
   
useEffect(()=>{

  const handleClick=(e)=>{
    if(!e.target.closest('.searchInp')){
      setSearchInp('')
      setSearchResult(null)
    }
  }

  window.addEventListener('click',handleClick)

  return ()=> window.removeEventListener('click',handleClick)

},[])
    useEffect(()=>{

 
      if(searchInp.length<3) return
      (async()=>{
        const result=await FetchData(`search?q=${searchInp}`)
        if(!result.success){setSearchResult('notfound')}else{
          setSearchResult(result.data)
        }
      })()
    },[searchInp]);
     const categoryItem=searchResult?.categories?.map((item)=> { return <div key={item._id} onClick={()=>navigate(`/products/${item._id}/${item.title.replaceAll(' ','-')}`)} className='flex items-center justify-between'>
      <img src={import.meta.env.VITE_BASE_FILE+item.image} alt={item.title} />
      <span>{item.title}</span>
     </div>});
     const productItem=searchResult?.products?.map((item)=>{ return <div key={item._id} onClick={()=>navigate(`/productDetails/${item._id}/${item.title.replaceAll(' ','-')}`)} className='flex items-center justify-between'>
      <img src={import.meta.env.VITE_BASE_FILE+item.images[0]} alt={item.title} />
      <span>{item.title}</span>
     </div>});
  return (
    <nav className='fixed top-0 w-full z-50 backdrop-blur-lg bg-white/80 border-b border-gray-200'>
        <div className='flex max-w-7xl mx-auto items-center justify-between py-3 px-6'>
        <Link to={'/'} className='text-2xl font-bold bg-linear-to-tr from-teal-500 to-indigo-500 bg-clip-text text-transparent hover:scale-110 transition'>Phone-Shope</Link>
     <div>
        <ul className='hidden md:flex items-center gap-8 font-medium text-teal-800'>
            <li ><Link className='hover:text-teal-600 transition' to={'/'}>Home</Link></li>
            <li ><Link className='hover:text-teal-600 transition' to={'/products/all/all-category'}>Products</Link></li>
            {token ?  <li > <button className='rounded-full text-red-500 hover:text-red-700 transition' onClick={()=>dispatch(logout())}>Logout</button></li>: <li><Link  className='px-4 py-1.5 rounded-full bg-teal-500 hover:bg-teal-600 transition text-white' to={'/auth'}>Login/Register</Link></li> }
        </ul>
     </div>
     <div className='flex items-center gap-5'>
        <div className='relative hidden sm:block '>
        <input type="text" placeholder='search..' 
        value={searchInp}
        onChange={(e)=>setSearchInp(e.target.value)}
        className='w-52 lg:w-64 searchInp bg-gray-100 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition'/>
        <div className={`absolute p-2 w-full rounded-md overflow-y-auto transition-all flex flex-col gap-2 ${searchInp?'h-100':'h-0'}`}>
            {searchInp<3 && 'min 3 character' }
            {categoryItem?.length>0 && <>
              <h2>categories</h2>
              {categoryItem}
            </>} 
            {productItem?.length>0 && <>
              <h2>products</h2>
              {productItem}
            </>}
            {searchInp.length>3 && searchResult=='notfound'? 'NOTFOUND':' ' }
        </div>
    </div>
        {token && <Link className='text-xl text-teal-800 hover:text-teal-600 transition' to={'/profile'}><CgProfile/></Link>}
        <div onClick={()=>navigate('/cart')} className='relative text-xl text-teal-800 hover:text-teal-600 hover:scale-110 transition cursor-pointer'>
          {cartLength !==0 && <span className='absolute -top-2 -right-2 bg-linear-to-r from-red-500 to-pink-500 text-white text-xs rounded-full px-1.5'>{cartLength}</span>}<FaCartPlus/> 
        </div>
        
     </div>
     </div>
    </nav>
  )
}
