import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FetchData from "../../Utils/FetchData";
import Loading from "../../Components/Loading";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../../Store/CartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [productVariant, setProductVariant] = useState(null);
  const [imgCurrentIndex, setImageCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  const { items } = useSelector((state) => state.cart);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await FetchData(`products/${id}`);

        if (res?.status === 404 || res?.success === false) {
          setError(res?.message || "محصول پیدا نشد");
          setLoading(false);
          return;
        }

        let p = null;

        if (res?.data) {
          if (!Array.isArray(res.data)) {
            p = res.data;
          } else if (res.data.length > 0) {
            p = res.data[0];
          }
        }

        if (!p && res?._id) {
          p = res;
        }

        if (!p) {
          setError("اطلاعات محصول خالی است");
          setLoading(false);
          return;
        }

        setProduct(p);

        let selectedVariant = null;
        const variants = p.productVariantIds || [];

        if (variants.length > 0) {
          selectedVariant = variants[0];
        }

        if (!selectedVariant && p.defaultProductVariantId) {
          selectedVariant = p.defaultProductVariantId;
        }

        setProductVariant(selectedVariant);

      } catch (err) {
        setError(err.message || "بارگذاری محصول با خطا مواجه شد");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <div dir="rtl" className="text-red-500 text-center py-10">{error}</div>;
  if (!product) return <div dir="rtl" className="text-center py-10">محصول پیدا نشد</div>;

  const formatPrice = (value) =>
    value !== undefined && value !== null
      ? new Intl.NumberFormat('fa-IR').format(Math.round(value)) + ' تومان'
      : 'نامشخص';

  const imgItems = product?.images?.map((image, index) => (
    <button
      key={index}
      onClick={() => setImageCurrentIndex(index)}
      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border transition transform shrink-0
        ${
          imgCurrentIndex === index
            ? "border-[#C99A44] ring-2 ring-[#C99A44]/40 scale-105"
            : "border-gray-200 hover:border-[#C99A44] hover:scale-105"
        }`}
    >
      <img
        src={import.meta.env.VITE_BASE_FILE + image}
        alt={product?.title}
        className="w-full h-full object-cover"
      />
    </button>
  ));

  const productVariantItems = product?.productVariantIds?.map((prv) => (
    <button
      key={prv?._id}
      onClick={() => setProductVariant(prv)}
      className={`px-3 py-1 rounded-full text-xs sm:text-sm border transition
        ${
          productVariant?._id === prv?._id
            ? "bg-[#132242] text-white border-[#132242] shadow-sm"
            : "bg-white text-gray-700 border-gray-300 hover:border-[#C99A44] hover:text-[#C99A44]"
        }`}
    >
      {prv?.variantIds?.value}
    </button>
  ));

  const productVariants = product?.productVariantIds?.map((e) => {
    const cartQuantity =
      items?.find((item) => item?._id == e?._id)?.cartQuantity || 0;
    return (
      <div
        key={e._id}
        className={`grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs sm:text-sm px-3 py-2 rounded-xl border text-right
        ${
          productVariant?._id === e?._id
            ? "border-[#C99A44] bg-[#FDF6E9]"
            : "border-gray-200 bg-gray-50"
        }`}
      >
        <p className="text-gray-700">
          موجودی: <span className="font-medium">{e?.quantity?.toLocaleString('fa-IR')}</span>
        </p>
        <p className="text-gray-700">
          قیمت: <span className="font-medium">{formatPrice(e?.price)}</span>
        </p>
        <p className="text-gray-700">
          تخفیف: <span className="font-medium">{e?.discountPercent?.toLocaleString('fa-IR')}٪</span>
        </p>
        <p className="text-emerald-600 font-semibold">
          قیمت نهایی: {formatPrice(e?.priceAfterDiscount)}
        </p>
        <p className="text-gray-500">فروش: {e?.boughtCount?.toLocaleString('fa-IR')}</p>
        {cartQuantity == 0 ? (
          <button
            disabled={cartQuantity == e?.quantity || e?.quantity === 0}
            className="bg-[#132242] disabled:opacity-30 text-white rounded-lg px-3 py-2 hover:bg-[#0B1526] transition"
            onClick={() => dispatch(addToCart({ ...e, productId: product }))}
          >
            افزودن به سبد
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <button
              className="bg-[#D64545] text-white rounded-lg px-3 py-2 hover:bg-red-600 transition"
              onClick={() => dispatch(removeFromCart(e._id))}
            >
              -
            </button>
            <span>{cartQuantity.toLocaleString('fa-IR')}</span>
            <button
              disabled={cartQuantity == e.quantity}
              className="bg-emerald-500 disabled:opacity-30 text-white rounded-lg px-3 py-2 hover:bg-emerald-600 transition"
              onClick={() => dispatch(addToCart({ ...e, productId: product }))}
            >
              +
            </button>
          </div>
        )}
      </div>
    );
  });

  return (
    <div dir="rtl" className="max-w-6xl mx-auto px-4 py-6 sm:py-8 text-right">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-6 lg:p-10">

          {/* گالری تصاویر */}
          <div className="flex flex-col gap-4">
            <div className="w-full border border-gray-200 rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center">
              <img
                src={import.meta.env.VITE_BASE_FILE + product?.images[imgCurrentIndex]}
                alt={product?.title}
                className="w-full h-64 sm:h-80 lg:h-112.5 object-contain bg-white"
              />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">{imgItems}</div>
          </div>

          {/* جزئیات محصول */}
          <div className="flex flex-col gap-5">
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1F2430] mb-2">
                {product?.title}
              </h1>
              <div className="flex flex-wrap gap-2 text-xs sm:text-sm text-gray-600">
                <span className="px-2 py-1 rounded-full bg-gray-100">
                  دسته‌بندی: <span className="font-semibold">{product?.categoryId?.title}</span>
                </span>
                <span className="px-2 py-1 rounded-full bg-gray-100">
                  برند: <span className="font-semibold">{product?.brandId?.title}</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700">
                <span className="font-semibold">{product?.avgRating?.toLocaleString('fa-IR')}</span>
                <span>⭐</span>
              </span>
              <span className="text-gray-500">{product?.ratingCount?.toLocaleString('fa-IR')} امتیاز</span>
            </div>

            {product.productVariantIds?.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-gray-800">انتخاب نوع محصول</h3>
                <div className="flex flex-wrap gap-2">{productVariantItems}</div>
              </div>
            )}

            {productVariant && (
              <div className="p-4 rounded-2xl bg-[#FDF6E9] border border-amber-100 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold">نوع:</span> {productVariant?.variantIds?.value}
                  </p>
                  <p className="text-xs text-gray-500">
                    فروش: {productVariant?.boughtCount?.toLocaleString('fa-IR')}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="text-gray-700">
                    <span className="font-medium">موجودی:</span> {productVariant?.quantity?.toLocaleString('fa-IR')}
                  </span>
                  <span className="text-gray-500 line-through">
                    {formatPrice(productVariant?.price)}
                  </span>
                  <span className="text-rose-600 font-semibold">
                    {productVariant?.discountPercent?.toLocaleString('fa-IR')}٪ تخفیف
                  </span>
                  <span className="text-emerald-600 font-bold text-lg">
                    {formatPrice(productVariant?.priceAfterDiscount)}
                  </span>
                </div>
              </div>
            )}

            {product?.productVariantIds?.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-gray-800">همه انواع موجود</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">{productVariants}</div>
              </div>
            )}

            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-1">توضیحات</h3>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                {product?.description}
              </p>
            </div>

            {product?.information?.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-2">مشخصات فنی</h3>
                <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                  {product.information.map((info, idx) => (
                    <div key={idx} className="flex justify-between bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
                      <span className="text-gray-500">{info.key}</span>
                      <span className="text-gray-800 font-medium">{info.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-2 flex flex-wrap gap-3">
              <button className="px-6 py-2.5 rounded-full bg-[#132242] text-white text-sm font-semibold shadow-md hover:bg-[#0B1526] active:bg-black transition">
                افزودن به سبد خرید
              </button>
              <button className="px-6 py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-gray-800 hover:border-[#C99A44] hover:text-[#C99A44] transition">
                خرید سریع
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}