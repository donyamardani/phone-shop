import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart, clear, removeFromCart } from '../../Store/CartSlice';

export default function Cart() {
  const { items, totalPrice, totalPriceAfterDiscount } = useSelector(state => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formatPrice = (value) =>
    new Intl.NumberFormat('fa-IR').format(Math.round(value || 0)) + ' تومان';

  if (items.length === 0) {
    return (
      <div dir="rtl" className="flex flex-col items-center justify-center h-[70vh] text-center px-4">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#132242]">سبد خرید شما خالی است</h2>
        <p className="text-gray-500 text-sm mt-2">هنوز محصولی به سبد خرید خود اضافه نکرده‌اید</p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 px-6 py-2.5 rounded-full bg-[#132242] text-white text-sm font-semibold hover:bg-[#0B1526] transition"
        >
          بازگشت به فروشگاه
        </button>
      </div>
    );
  }

  return (
    <div dir="rtl" className="max-w-6xl mx-auto p-4 md:p-8 text-right">
      <h1 className="text-xl sm:text-2xl font-bold text-[#132242] mb-6 border-r-4 border-[#C99A44] pr-3">
        سبد خرید
      </h1>

      {/* نسخه دسکتاپ - جدول */}
      <div className="hidden md:block overflow-x-auto shadow-sm border border-gray-200 rounded-2xl">
        <table className="w-full text-right text-gray-600">
          <thead className="bg-[#F7F4EC] border-b border-gray-200 text-xs uppercase font-semibold text-gray-500">
            <tr>
              <th className="px-6 py-4">محصول</th>
              <th className="px-6 py-4">تصویر</th>
              <th className="px-6 py-4">قیمت واحد</th>
              <th className="px-6 py-4">تعداد</th>
              <th className="px-6 py-4">جمع</th>
              <th className="px-6 py-4 text-center">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item) => (
              <tr key={item._id} className="hover:bg-[#FDFCF9] transition">
                <td
                  className="px-6 py-4 font-medium text-[#1F2430] cursor-pointer max-w-[220px] line-clamp-1"
                  onClick={() => navigate(`/productDetails/${item.productId._id}/${(item.productId.title).replaceAll(' ', '-')}`)}
                >
                  {item.productId.title}
                </td>
                <td className="px-6 py-4">
                  <img
                    src={import.meta.env.VITE_BASE_FILE + item.productId.images[0]}
                    alt={item.productId.title}
                    className="w-16 h-16 object-cover rounded-lg border border-gray-100"
                  />
                </td>
                <td className="px-6 py-4">{formatPrice(item.priceAfterDiscount)}</td>
                <td className="px-6 py-4">{item.cartQuantity.toLocaleString('fa-IR')}</td>
                <td className="px-6 py-4 font-semibold text-[#132242]">
                  {formatPrice(item.priceAfterDiscount * item.cartQuantity)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center items-center gap-2">
                    <button
                      onClick={() => dispatch(removeFromCart(item._id))}
                      className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-lg hover:bg-gray-200 transition text-lg"
                    >
                      -
                    </button>
                    <button
                      onClick={() => dispatch(addToCart(item))}
                      className="w-8 h-8 flex items-center justify-center bg-[#132242] text-white rounded-lg hover:bg-[#0B1526] transition text-lg"
                    >
                      +
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* نسخه موبایل - کارت */}
      <div className="md:hidden space-y-3">
        {items.map((item) => (
          <div key={item._id} className="bg-white border border-gray-200 rounded-2xl p-3 shadow-sm flex gap-3">
            <img
              src={import.meta.env.VITE_BASE_FILE + item.productId.images[0]}
              alt={item.productId.title}
              className="w-20 h-20 object-cover rounded-lg border border-gray-100 shrink-0"
              onClick={() => navigate(`/productDetails/${item.productId._id}/${(item.productId.title).replaceAll(' ', '-')}`)}
            />
            <div className="flex flex-col justify-between flex-1 min-w-0">
              <p
                className="font-medium text-[#1F2430] text-sm line-clamp-2 cursor-pointer"
                onClick={() => navigate(`/productDetails/${item.productId._id}/${(item.productId.title).replaceAll(' ', '-')}`)}
              >
                {item.productId.title}
              </p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-[#132242] font-semibold text-sm">
                  {formatPrice(item.priceAfterDiscount * item.cartQuantity)}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch(removeFromCart(item._id))}
                    className="w-7 h-7 flex items-center justify-center bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                  >
                    -
                  </button>
                  <span className="text-sm w-5 text-center">{item.cartQuantity.toLocaleString('fa-IR')}</span>
                  <button
                    onClick={() => dispatch(addToCart(item))}
                    className="w-7 h-7 flex items-center justify-center bg-[#132242] text-white rounded-lg hover:bg-[#0B1526] transition"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* جمع کل و اکشن‌ها */}
      <div className="mt-8 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-[#F7F4EC] p-6 rounded-2xl border border-gray-100">
        <div className="text-base sm:text-lg text-gray-700 text-center md:text-right">
          {totalPrice !== totalPriceAfterDiscount && (
            <p className="text-xs text-gray-400 line-through mb-1">{formatPrice(totalPrice)}</p>
          )}
          جمع کل:{" "}
          <span className="font-bold text-[#132242] text-xl">{formatPrice(totalPriceAfterDiscount)}</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => dispatch(clear())}
            className="px-6 py-2.5 border border-gray-300 rounded-full text-gray-600 hover:bg-gray-100 transition text-sm font-semibold"
          >
            خالی کردن سبد
          </button>
          <button className="px-6 py-2.5 bg-[#C99A44] text-white rounded-full hover:bg-[#B3852F] transition text-sm font-semibold shadow-md">
            ادامه فرآیند خرید
          </button>
        </div>
      </div>
    </div>
  );
}