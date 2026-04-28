import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { FaCartPlus } from 'react-icons/fa'
import { CgProfile } from 'react-icons/cg'
import { logout } from '../../Store/AuthSlice'

export default function Navbar() {
  const { token } = useSelector((state) => state.auth)
  const cartLength = useSelector((state) => state.cart.items).length
  const dispatch = useDispatch()

  return (
    <nav className="w-full backdrop-blur-lg bg-white/70 shadow-md px-10 py-4 flex items-center justify-between sticky top-0 z-50">

      {/* Logo */}
      <h1 className="text-3xl font-extrabold text-blue-700 tracking-wide hover:scale-105 transition-transform">
        <Link to="/">Phone-Shop</Link>
      </h1>

      {/* Links */}
      <ul className="flex items-center gap-8 font-semibold text-gray-700">
        
        <li>
          <Link className="hover:text-blue-600 transition-colors" to="/">Home</Link>
        </li>

        <li>
          <Link className="hover:text-blue-600 transition-colors" to="/products/all/all-category">
            Products
          </Link>
        </li>

        {token ? (
          <li>
            <button
              onClick={() => dispatch(logout())}
              className="px-4 py-1.5 rounded-lg bg-red-500 text-white shadow hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </li>
        ) : (
          <li>
            <Link
              className="px-4 py-1.5 rounded-lg bg-blue-600 text-white shadow hover:bg-blue-700 transition-colors"
              to="/auth"
            >
              Login/Register
            </Link>
          </li>
        )}

      </ul>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            className="border border-gray-300 rounded-full px-4 py-1.5 outline-none w-56 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-sm transition"
          />
          <div className="absolute left-0 top-11 bg-white shadow-lg w-full rounded-xl">
            {/* search result */}
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-2xl text-gray-700">

          {token && (
            <Link
              to="/profile"
              className="hover:text-blue-600 transition-colors hover:scale-110"
            >
              <CgProfile />
            </Link>
          )}

          <div className="relative cursor-pointer hover:text-blue-600 transition-all hover:scale-110">
            {cartLength !== 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-1.5 rounded-full shadow">
                {cartLength}
              </span>
            )}
            <FaCartPlus />
          </div>

        </div>

      </div>

    </nav>
  )
}
