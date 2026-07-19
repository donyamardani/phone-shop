import React, { useEffect, useState } from 'react'
import { CgProfile } from 'react-icons/cg'
import { FaShoppingCart, FaBars, FaTimes, FaSearch } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../../Store/AuthSlice'
import FetchData from '../../Utils/FetchData'

export default function Navbare() {
  const { token } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const cartLength = useSelector((state) => state.cart.items).length
  const navigate = useNavigate()
  const [searchInp, setSearchInp] = useState('')
  const [searchResult, setSearchResult] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest('.searchInp')) {
        setSearchInp('')
        setSearchResult(null)
      }
    }
    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [])

  useEffect(() => {
    if (searchInp.length < 3) return
    ;(async () => {
      const result = await FetchData(`search?q=${searchInp}`)
      if (!result.success) {
        setSearchResult('notfound')
      } else {
        setSearchResult(result.data)
      }
    })()
  }, [searchInp])

  const goTo = (path) => {
    setSearchInp('')
    setSearchResult(null)
    setMobileMenuOpen(false)
    navigate(path)
  }

  const categoryItem = searchResult?.categories?.map((item) => (
    <div
      key={item._id}
      onClick={() => goTo(`/products/${item._id}/${item.title.replaceAll(' ', '-')}`)}
      className="flex items-center gap-3 justify-between rounded-lg px-3 py-2 hover:bg-[#F7F4EC] cursor-pointer transition"
    >
      <div className="flex items-center gap-3">
        <img
          src={import.meta.env.VITE_BASE_FILE + item.image}
          alt={item.title}
          className="w-9 h-9 rounded-full object-cover border border-gray-200"
        />
        <span className="text-sm text-[#1F2430]">{item.title}</span>
      </div>
      <span className="text-[10px] text-gray-400">دسته‌بندی</span>
    </div>
  ))

  const productItem = searchResult?.products?.map((item) => (
    <div
      key={item._id}
      onClick={() => goTo(`/productDetails/${item._id}/${item.title.replaceAll(' ', '-')}`)}
      className="flex items-center gap-3 justify-between rounded-lg px-3 py-2 hover:bg-[#F7F4EC] cursor-pointer transition"
    >
      <div className="flex items-center gap-3">
        <img
          src={import.meta.env.VITE_BASE_FILE + item.images[0]}
          alt={item.title}
          className="w-9 h-9 rounded-lg object-cover border border-gray-200"
        />
        <span className="text-sm text-[#1F2430] line-clamp-1">{item.title}</span>
      </div>
      <span className="text-[10px] text-gray-400">محصول</span>
    </div>
  ))

  return (
    <nav dir="rtl" className="fixed top-0 inset-x-0 z-50 backdrop-blur-lg bg-white/85 border-b border-gray-200 shadow-sm">
      <div className="flex max-w-7xl mx-auto items-center justify-between py-3 px-4 sm:px-6 lg:px-8 gap-4">

        {/* برند */}
        <Link
          to="/"
          className="text-xl sm:text-2xl font-extrabold bg-gradient-to-l from-[#C99A44] to-[#132242] bg-clip-text text-transparent whitespace-nowrap hover:opacity-80 transition"
        >
        کافه دیجی
        </Link>

        {/* منوی دسکتاپ */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-[#132242]">
          <li>
            <Link className="hover:text-[#C99A44] transition" to="/">
              خانه
            </Link>
          </li>
          <li>
            <Link className="hover:text-[#C99A44] transition" to="/products/all/all-category">
              محصولات
            </Link>
          </li>
          {token ? (
            <li>
              <button
                className="rounded-full text-red-500 hover:text-red-700 transition font-medium"
                onClick={() => dispatch(logout())}
              >
                خروج
              </button>
            </li>
          ) : (
            <li>
              <Link
                className="px-4 py-1.5 rounded-full bg-[#132242] hover:bg-[#0B1526] transition text-white text-sm"
                to="/auth"
              >
                ورود / ثبت‌نام
              </Link>
            </li>
          )}
        </ul>

        {/* آیکون‌ها */}
        <div className="flex items-center gap-3 sm:gap-5">

          {token && (
            <Link
              className="text-xl text-[#132242] hover:text-[#C99A44] transition"
              to="/profile"
              title="پروفایل"
            >
              <CgProfile />
            </Link>
          )}

          <div
            onClick={() => navigate('/cart')}
            className="relative text-xl text-[#132242] hover:text-[#C99A44] hover:scale-110 transition cursor-pointer"
            title="سبد خرید"
          >
            {cartLength !== 0 && (
              <span className="absolute -top-2 -left-2 bg-gradient-to-l from-[#D64545] to-[#C99A44] text-white text-[10px] rounded-full px-1.5 min-w-[18px] text-center leading-4">
                {cartLength}
              </span>
            )}
            <FaShoppingCart />
          </div>

          {/* دکمه منوی موبایل */}
          <button
            className="md:hidden text-xl text-[#132242]"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="باز کردن منو"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* منوی موبایل */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-3">
          <Link onClick={() => setMobileMenuOpen(false)} className="block py-2 font-medium text-[#132242]" to="/">
            خانه
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-medium text-[#132242]"
            to="/products/all/all-category"
          >
            محصولات
          </Link>
          {token ? (
            <button
              className="block py-2 font-medium text-red-500"
              onClick={() => {
                dispatch(logout())
                setMobileMenuOpen(false)
              }}
            >
              خروج
            </button>
          ) : (
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="inline-block px-4 py-2 rounded-full bg-[#132242] text-white text-sm"
              to="/auth"
            >
              ورود / ثبت‌نام
            </Link>
          )}
        </div>
      )}
    </nav>
  )
}