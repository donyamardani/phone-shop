import React, { useEffect, useState } from "react";
import FetchData from "../../../Utils/FetchDta";
import Loading from "../../../Components/Loading";
import CategoryCard from "./CategoryCard";

export default function CategorySection() {
  const [categories, setCategories] = useState(null);

  useEffect(() => {
   (async ()=>{
      const result = await FetchData(
        "categories?limit=100&page=1&sort=createdAt"
      );

      if (result?.success) {
        setCategories(result.data);
      }}


    )()
  }, []);

  if (!categories) return <Loading />;

  const items = categories.map((ct) => (
    <CategoryCard
      key={ct._id}
      image={ct.image}
      id={ct._id}
      title={ct.title}
    />
  ));

  return (
    <section className="w-full bg-white py-12 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-2xl font-bold bg-linear-to-tr mb-8  from-teal-500 to-indigo-500 bg-clip-text text-transparent hover:scale-y-110 transition">
          Categories
        </h2>

        <div className="grid gap-6
        grid-cols-2
        sm:grid-cols-3
        md:grid-cols-4
        lg:grid-cols-5
        xl:grid-cols-6">
          {items}
        </div>

      </div>
    </section>
  );
}
