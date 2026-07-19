import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FetchData from "../../Utils/FetchData";
import ProductCard from "./ProductsCard";
import Loading from "../../Components/Loading";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState("-createdAt");
  const [page, setPage] = useState(1);
  const [productCount, setProductCount] = useState(0);
  const { categoryId } = useParams();
  const itemsPerPage = 10;
  const [price, setPrice] = useState([null, null]);

  useEffect(() => {
    (async () => {
      const params = new URLSearchParams();
      params.append('sort', sort);
      params.append('page', page);
      params.append('limit', itemsPerPage);
      params.append('populate', 'defaultProductVariantId,categoryId,brandId');

      if (price[0] !== null) params.append('minPrice[$gte]', price[0]);
      if (price[1] !== null) params.append('maxPrice[$lte]', price[1]);

      if (categoryId !== 'all') params.append('categoryId', categoryId);

      const result = await FetchData(`products?${params.toString()}`);

      setProducts(result.data);
      setProductCount(result.count);
    })();
  }, [sort, price, page, categoryId]);

  const items = products?.map((pr) => (
    <ProductCard
      avgRating={pr?.avgRating}
      variantIds={pr?.defaultProductVariantId?.variantId ? [pr.defaultProductVariantId.variantId] : []}
      image={pr?.images[0]}
      discountPercent={pr?.defaultProductVariantId?.discountPercent}
      title={pr?.title}
      id={pr?._id}
      price={pr?.defaultProductVariantId?.price}
      priceAfterDiscount={pr?.defaultProductVariantId?.priceAfterDiscount}
      key={pr?._id}
    />
  ));

  const handlePriceChange = (e, index) => {
    const newPrice = [...price];
    newPrice[index] = e.target.value;
    setPrice(newPrice);
  };

  const totalPages = Math.ceil(productCount / itemsPerPage);

  return (
    <div dir="rtl" className="container mx-auto px-4 py-8 text-right">
      {/* نوار فیلتر و مرتب‌سازی */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-6 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <select
            name="sort"
            onChange={(e) => { setSort(e.target.value); setPage(1); }}
            value={sort}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C99A44] focus:border-transparent text-sm bg-white"
          >
            <option value="-createdAt">جدیدترین</option>
            <option value="title">حروف الفبا (الف تا ی)</option>
            <option value="-title">حروف الفبا (ی تا الف)</option>
            <option value="-avgRating">بیشترین امتیاز</option>
          </select>

          <div className="flex gap-2">
            <input
              type="number"
              placeholder="حداقل قیمت"
              value={price[0] ?? ''}
              onChange={(e) => handlePriceChange(e, 0)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C99A44] focus:border-transparent w-28 sm:w-32 text-sm"
            />
            <input
              type="number"
              placeholder="حداکثر قیمت"
              value={price[1] ?? ''}
              onChange={(e) => handlePriceChange(e, 1)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C99A44] focus:border-transparent w-28 sm:w-32 text-sm"
            />
          </div>
        </div>

        <p className="text-sm text-gray-500 md:self-center">
          {productCount ? `${productCount.toLocaleString('fa-IR')} محصول یافت شد` : ''}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6">
        {products === undefined ? (
          <div className="col-span-full"><Loading /></div>
        ) : products?.length > 0 ? (
          items
        ) : (
          <div className="col-span-full text-center text-gray-500 py-16">
            محصولی با این مشخصات پیدا نشد.
          </div>
        )}
      </div>

      {/* صفحه‌بندی */}
      {productCount > itemsPerPage && (
        <div className="flex justify-center items-center mt-10 gap-4">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className={`px-4 py-2 rounded-lg text-sm transition ${page === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#132242] text-white hover:bg-[#0B1526]'}`}
          >
            قبلی
          </button>
          <span className="text-gray-700 font-medium text-sm">
            صفحه {page.toLocaleString('fa-IR')} از {totalPages.toLocaleString('fa-IR')}
          </span>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
            className={`px-4 py-2 rounded-lg text-sm transition ${page === totalPages ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#132242] text-white hover:bg-[#0B1526]'}`}
          >
            بعدی
          </button>
        </div>
      )}
    </div>
  );
}