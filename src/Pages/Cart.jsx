import React, { useContext, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { proppic } from "../assets/propspic";
import { LoginContext } from "../Context/LogInContext";

function Cart() {
  const {loggedIn} = useContext(LoginContext)
  const currentUserId = JSON.parse(localStorage.getItem("currentUserId"));  
  
  const { cart, setCart } = useContext(CartContext);
  const [currentUserCart, setCurrentUserCart] = useState(()=>{
    return cart.filter((property)=> property.currentUserId === currentUserId) 
  });
  
  let total = 0;
  currentUserCart.map((property) => {
    total += +property.price;
  });

  const removeProduct = (id) => {
    const updatedCart = cart.filter((property) => !(property.id === id && property.currentUserId === currentUserId) );  
    setCurrentUserCart(currentUserCart.filter((property) => property.id !== id ))  
    setCart(updatedCart);
};

  return (
    <div className="min-h-screen bg-dark text-t-white">
      <div className="text-center text-3xl font-bold underline">Cart Page</div>
      <div className="p-4">
        {currentUserCart.length > 0 && loggedIn ? (
          <ul>
            {currentUserCart.map((property) => (
              <li className="text-xl relative border border-btnColor z-10">
                <div className="flex items-center justify-between bg-dark2 py-4 px-9">
                  <img className="max-h-28 rounded-2xl" src={property.pic} />
                  <p>{property.title}</p>
                  <p>{property.bedrooms}</p>
                  <p>{property.size}</p>
                  <p className="text-btnColor">{(+property.price).toLocaleString()}</p>
                  <img 
                    onClick={() => removeProduct(property.id)}
                    src={proppic.bin}
                    className="absolute right-0 top-0 max-h-7 hover:cursor-pointer p-1 bg-btnColor hover:bg-btn-HColor"
                  />
                </div>
              </li>
            ))}
            <div className="p-5 flow-root text-btnColor text-xl font-bold">
              <p className="float-right">Your Total is {total.toLocaleString()}</p>
            </div>
          </ul>
        ) : (
          <p className="text-t-white text-xl text-center">Cart is Empty</p>
          
        )}
      </div>
    </div>
  );
}

export default Cart;
