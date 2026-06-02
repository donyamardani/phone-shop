import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart, clear, removeFromCart } from '../../Store/CartSlice';

export default function Cart() {
  const { items, totalPrice, totalPriceAfterDiscount } = useSelector(state => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-slate-500">
        <h2 className="text-2xl font-light">Your cart is empty</h2>
        <button 
          onClick={() => navigate('/')} 
          className="mt-4 px-6 py-2 bg-slate-900 text-white rounded hover:bg-slate-700 transition"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-2xl font-medium text-slate-800 mb-6">Shopping Cart</h1>
      
      <div className="overflow-x-auto shadow-sm border border-slate-200 rounded-lg">
        <table className="w-full text-left text-slate-600">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Image</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Quantity</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item._id} className="hover:bg-slate-50 transition">
                <td 
                  className="px-6 py-4 font-medium text-slate-900 cursor-pointer" 
                  onClick={() => navigate(`/productDetails/${item.productId._id}/${(item.productId.title).replaceAll(' ', '-')}`)}
                >
                  {item.productId.title}
                </td>
                <td className="px-6 py-4">
                  <img 
                    src={import.meta.env.VITE_BASE_FILE + item.productId.images[0]} 
                    alt={item.productId.title} 
                    className="w-16 h-16 object-cover rounded-md border border-slate-100" 
                  />
                </td>
                <td className="px-6 py-4">${(item.priceAfterDiscount).toFixed(2)}</td>
                <td className="px-6 py-4">{item.cartQuantity}</td>
                <td className="px-6 py-4 font-semibold">${(item.priceAfterDiscount * item.cartQuantity).toFixed(2)}</td>
                <td className="px-6 py-4 flex justify-center gap-2">
                  <button 
                    onClick={() => dispatch(removeFromCart(item._id))} 
                    className="px-3 py-1 bg-slate-100 rounded hover:bg-slate-200"
                  >
                    -
                  </button>
                  <button 
                    onClick={() => dispatch(addToCart(item))} 
                    className="px-3 py-1 bg-slate-900 text-white rounded hover:bg-slate-700"
                  >
                    +
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50 p-6 rounded-lg border border-slate-100">
        <div className="text-lg text-slate-700">
          Subtotal: <span className="font-bold text-slate-900">${totalPriceAfterDiscount}</span>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => dispatch(clear())} 
            className="px-6 py-2 border border-slate-300 rounded text-slate-600 hover:bg-slate-100 transition"
          >
            Clear Cart
          </button>
          <button className="px-6 py-2 bg-slate-900 text-white rounded hover:bg-slate-700 transition">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
