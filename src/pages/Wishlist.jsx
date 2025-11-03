import { faCartShopping, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import Header from '../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { RemoveWishListItem } from '../redux/Wishlist'
import { addToCart } from '../redux/cartSlice'


function Wishlist() {
  const wishlistData = useSelector(state => state.wishlistReducer)
  const dispatch = useDispatch()
  const cartData = useSelector(state => state.cartReducer)

  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
    dispatch(RemoveWishListItem(product?.id))
    const existingProduct = cartData?.find(item => item?.id == product?.id)
    if(existingProduct){
      alert("Product Updated Successfully!!!")
    }
  }

  return (
    <>

      <Header />
      <div className='pt-36 mx-5'>
        <h1 className='text-3xl font-bold text-center text-red-500 my-5'>My Wishlist</h1>

        {wishlistData?.length > 0 ?

          < div className='grid grid-cols-4 gap-4'>

            {wishlistData?.map((product) => (
              <div className='rounded p-2 shadow'>
                {/* image */}
                <img height={"200px"} src={product.thumbnail} alt="" />
                {/* title */}
                <h3 className='text-center font-bold text-xl'>{product.title}</h3>
                {/* action btns*/}
                <div className='flex justify-evenly text-2xl my-2'>
                  <button onClick={() => dispatch(RemoveWishListItem(product?.id))} className=''><FontAwesomeIcon icon={faHeartCircleXmark} className='text-red-500' /></button>
                  <button onClick={() => handleAddToCart(product)} className=''><FontAwesomeIcon icon={faCartShopping} className='text-green-500' /></button>
                </div>
              </div>

            ))

            }

          </div >
          :

          <p>Your wishlist is empty</p>

        }
      </div >

    </>
  )
}

export default Wishlist