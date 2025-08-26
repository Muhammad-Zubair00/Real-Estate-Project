import React, { useContext } from 'react'
import { CartContext} from '../Context/CartContext'
import { LoginContext } from '../Context/LogInContext';
import { toast } from 'react-toastify';


function Cards({id, pic, title, price, size, bedrooms, description}) {
  const {loggedIn} = useContext(LoginContext)
  const {addToCart} = useContext(CartContext);
  
  const currentUserId = JSON.parse(localStorage.getItem("currentUserId"));

  const handleCart = ()=>{
    if(loggedIn){
      const selectedProperty = {
        id,
        pic,
        title,
        price,
        size,
        bedrooms,
        description,
        currentUserId
      }

      addToCart(selectedProperty)
      toast.success("Added in Cart")
    }else
    toast.error("Please Log In") 
  }

  return (
    <div className='flex justify-center m-4 max-h-min'>
      <div className="rounded-2xl overflow-hidden shadow-lg bg-dark2">
        <img className="w-full transition-transform duration-700 hover:scale-110" src={pic} />
        <div className="px-6 py-3">
          <div className='lg:text-lg text-sm '>
            <div className="mb-2">{title}</div>
            <div className='flex lg:flex-col lg:px-1 md:flex-row flex-col mb-1'>
              <p className='text-btnColor font-bold hover:text-btn-HColor hover:cursor-pointer'>${(+price).toLocaleString()}/mon</p>
              <p className='font-bold'>{size}</p>
              <p className='font-bold'>{bedrooms}</p>
            </div>
            <p className='font-light text-sm'>{description}</p>
          </div>
          <div className='flex justify-center mt-2'>
          <button 
            onClick={handleCart}
            className='rounded-lg text-t-white bg-btnColor hover:bg-btn-HColor px-8 py-2'          
          >
            BUY NOW
          </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cards