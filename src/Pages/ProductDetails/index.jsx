import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import FetchData from '../../Utils/FetchDta'
import Loading from '../../Components/Loading'
import { useDispatch, useSelector } from 'react-redux'

export default function ProductDetails() {
  const {id}=useParams()
  const [product,setProduct]=useState()
  const [productVariant,setProductVariant]=useState()
  const [imgCurentIndex,setImgCurentIndex]=useState(0)
  const dispatch=useDispatch()
  const {items}=useSelector((state)=>state.cart);
  
  useEffect(()=>{
    (
      async()=>{
        const res=await FetchData(`products/${id}`)
        setProduct(res.data[0])
        res.data[0].productVariantIds.map((item)=>{if(item._id==id){
          setProductVariant(item)
        }})
      }
    )()
  },[]);
  const imgItem=product.images?.map((image,index)=>{
    return <img src={import.meta.env.VITE_BASE_FILE+image} alt={image?.title} onClick={setImgCurentIndex(index)}/>
  });
  const productVariantItems=product.productVariantIds?.map((prv)=>{return <div onClick={()=>setProductVariant(prv)}>
    {prv.variantId.value}
  </div>});
  const productVariants=product.productVariantIds.map((e)=>{
   const cartQuantity=
   items.find((item)=>(item._id==e._id))?.cartQuantity || 0;
   return(
    <div key={e._id}>
      <p>{e.quantity}</p>
      <p>{e.price}</p>
      <p>{e.discountPercent}</p>
      <p>{e.priceAfterdiscount}</p>
      <p>Sold: {e.boughtCount}</p>
      {
        cartQuantity==0 ? 
        (
          <button onClick={()=>dispatch(addToCart({...e,productId:product}))}>
            Add
          </button>
        )
        :
        (
          <div>
            <button onClick={()=>dispatch(removeToCart(e._id))}>-</button>
            <span>{cartQuantity}</span>
            <button onClick={()=>dispatch(addToCart({...e,productId:product}))}>+</button>
          </div>
        )
      }
    </div>
   )
  })
  if(!product) return<Loading/>

  return (
    <>
    <div>
      <div>
        <img src={import.meta.env.VITE_BASE_FILE+product.images[imgCurentIndex]} alt="" />
      </div>
      <div>
        {imgItem}
      </div>
    </div>
    <div>
      <h2>{product.title}</h2>
      <h2>category:{product.categoryId.title}</h2>
      <h2>brand:{product.brandId.title}</h2>
      <div>
        <span>
          rating avg:{product.avgRating} ⭐
        </span>
        <span>rating count:{product.ratingCount}</span>
      </div>
      {product.productVariantIds.length>0 && 
        (<div>
          <h3>choose variant</h3>
          <div>
            {productVariantItems}
          </div>
        </div>)}
        {productVariant && (
          <div>
            <div>
              <p>variant:{productVariant.variantId.value}</p>
              <p>sold:{productVariant.boughtCount}</p>
            </div>
            <div>
              <span>Qty:{productVariant.quantity}</span>
              <span>{productVariant.price}</span>
              <span>-{productVariant.dicountPercent}%</span>
              <span>{priceAfterdiscount}</span>
            </div>
          </div>
        )}
        {product.productVariantIds.length>0 && (
          <div>
            <h3>All Variant:</h3>
            <div>
              {productVariants}
            </div>
          </div>
        )}
      <p>{product.description}</p>

    </div>
    
    {/* CTA buttons */}
    <div className="mt-2 flex flex-wrap gap-3">
      <button className="px-6 py-2.5 rounded-full bg-indigo-600 text-white text-sm font-semibold shadow-md hover:bg-indigo-700 active:bg-indigo-800 transition">
        Add to Cart
      </button>
      <button className="px-6 py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-gray-800 hover:border-indigo-500 hover:text-indigo-600 transition">
        Buy Now
      </button>
    </div>
    </>
  )
}
