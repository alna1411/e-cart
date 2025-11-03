import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToWishList } from "../redux/Wishlist";
import { addToCart } from "../redux/cartSlice";

function View() {
  const {id} = useParams()
  // console.log(id);

  const dispatch = useDispatch()
  const wishlistData = useSelector(state=> state.wishlistReducer)
  console.log(wishlistData);
  


  const [product, setProduct] = useState({})
  // console.log(product);

  const handleAddWishlist = ()=>{
    const existingProduct = wishlistData?.find(item=>item.id == product.id)
    if(existingProduct){
      alert('product already in wishlist...Add another!!!')
    }else{
      dispatch(addToWishList(product))
    }
  }
  

  useEffect(()=>{
    const allProducts = JSON.parse(sessionStorage.getItem("allproducts"))
    setProduct(allProducts.find((item)=>item.id == id))
  },[])


  
  
  return (
    <>
      <Header />
      <div className="pt-32 mx-5">
        <div className="grid lg:grid-cols-2 gap-4 items-center">
          <div className="flex flex-col justify-between items-center">
            <img src={product?.thumbnail} width={"350px"} height={"350px"} alt="" />
            <div className="flex justify-between mt-5 w-100">
              <button onClick={handleAddWishlist} className="rounded p-2 text-white bg-blue-600">ADD TO WISHLIST</button>
              <button onClick={()=>dispatch(addToCart(product))} className="rounded p-2 text-white bg-green-600">ADD TO CART</button>
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold">{product?.title}</h1>
            <h2 className="text-2xl text-red-500 font-bold mt-2">₹{product?.price}</h2>
            <h3 className="text-xl mt-2"><span className="font-bold">Brand : </span> {product?.brand}</h3>
            <h3 className="text-xl mt-2"><span className="font-bold">Category : </span> {product?.category}</h3>
            <h3 className="text-xl mt-2"><span className="font-bold">Description : </span> {product?.description}</h3>
            <h3 className="text-xl mt-2 font-bold my-5">Client Reviews</h3>

            {/* Duplicate the reviews */}
            {
              product?.reviews?.length > 0 &&
              product?.reviews?.map((item, index) => (
                <div key={index} className="shadow rounded my-3 p-2">
                  <p><span>{item?.reviewerName}</span> : {item?.comment}</p>
                  <p>Rating : {item?.rating} <FontAwesomeIcon icon={faStar} className="text-yellow-400"/></p>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </>
  );
}

export default View;
