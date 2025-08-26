import React, { useState, useContext, useEffect } from "react";
import { proppic } from "../assets/propspic";
import { NavLink } from "react-router-dom";
import { LoginContext } from "../Context/LogInContext";
import { CartContext } from "../Context/CartContext";

function NavBar() {
  const name = JSON.parse(localStorage.getItem("currentUser")) || [];
  const userId = JSON.parse(localStorage.getItem("currentUserId"));
  const { cart, setCart } = useContext(CartContext);
  const { loggedIn, setLoggedIn } = useContext(LoginContext);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cartLength, setCartLength] = useState(() => {
    return cart.filter((property) => property.currentUserId === userId).length;
  });
  const [currentUserCart, setCurrentUserCart] = useState(()=>{
    return cart.filter((property)=> property.currentUserId === userId) 
  });


  const logout = () => {
    setLoggedIn(false);
  };
  const drawerClicked = () => {
    setDrawerOpen(!drawerOpen);
  };
  let total = 0;
  currentUserCart.map((property) => {
    total += +property.price;
  });
  
  const removeProduct = (id) => {
    const updatedCart = cart.filter((property) => !(property.id === id && property.currentUserId === userId) );  
    setCart(updatedCart);
  };
  
  useEffect(() => {
    setCartLength(cart.filter((property) => property.currentUserId === userId).length);
    setCurrentUserCart(cart.filter((property)=> property.currentUserId === userId));
  }, [cart]);


  return (
    <>
      <div className="md:flex justify-between items-center p-6 hidden text-t-white bg-dark">
        <img src={proppic.logo} className="max-h-9 bg-light p-1 rounded-lg" />
        <div className="flex items-center">
          <img
            src={proppic.phone}
            className="w-7 h-7 bg-light rounded-full p-1"
          />
          <ul className="text-xs min-w-28 px-2">
            <li>1-800-1234-5678</li>
            <li>1-800-1234-5679</li>
          </ul>
        </div>

        <div className="flex items-center">
          <img
            src={proppic.map}
            className="w-7 h-7 bg-light rounded-full p-1"
          />
          <p className="text-xs min-w-40 px-2">
            2130 Fulton Street
            <br /> San Diego, CA 49117-1080
          </p>
        </div>

        <NavLink>
          <img
            src={proppic.cart}
            className="w-8 h-8 bg-light rounded-full p-1 absolute"
            onClick={drawerClicked}
          />
          {loggedIn ? (
            <p className="relative text-light left-7 bottom-3 font-bold rounded-full px-2 bg-btnColor">
              {cartLength}
            </p>
          ) : (
            <p>0</p>
          )}
        </NavLink>

        {loggedIn ? (
          <div>
            <p className="font-bold text-btnColor text-xl">Hi, {name} !</p>
            <button
              className="rounded-lg text-t-white bg-btnColor hover:bg-btn-HColor px-8 py-2"
              onClick={logout}
            >
              Log Out
            </button>
          </div>
        ) : (
          <NavLink to="/registration">
            <button className=" text-btnColor border-2 rounded-lg hover:bg-btnColor hover:text-t-white hover:border-transparent border-btnColor px-8 py-2">
              Register Now
            </button>
          </NavLink>
        )}
      </div>

      <div className="flex min-w-full md:hidden px-2 py-3 justify-between items-center bg-dark2">
        <img src={proppic.menu} alt="" className="bg-light rounded-full p-1" />
        <div className="px-2">
          <img
            src={proppic.logo}
            alt=""
            className="max-h-9 bg-light rounded p-1"
          />
        </div>

        <div className="">
          <img src={proppic.profile} className="bg-light rounded-full p-1" />
        </div>
      </div>

      <nav className="sticky top-0 z-20">
        <ul className="gap-9 px-9 py-3 text-t-white bg-dark2 md:flex hidden ">
          <NavLink to="/">
            <li className=" cursor-pointer hover:text-btnColor">HOME</li>
          </NavLink>

          <NavLink to="/aboutus">
            <li className=" cursor-pointer hover:text-btnColor">ABOUT US</li>
          </NavLink>

          <NavLink to="/typography">
            <li className=" cursor-pointer hover:text-btnColor">TYPOGRAPHY</li>
          </NavLink>

          <NavLink to="/contacts">
            <li className=" cursor-pointer hover:text-btnColor">CONTACTS</li>
          </NavLink>
        </ul>
      </nav>

      <div
        className={`fixed top-0 right-0 h-screen bg-dark2 w-1/3 overflow-y-auto transform 
          ${drawerOpen ? "translate-x-0" : "translate-x-full"} 
          transition-transform duration-300 z-30`}
      >
        <div className="font-bold flex justify-between py-2 px-4">
          <h2 className="text-xl text-light">Your Cart</h2>
          <img src={proppic.close}
            className="invert hover:cursor-pointer"
            onClick={drawerClicked}
          />
        </div>

      
        <div className="p-1 text-t-white">
          {currentUserCart.length > 0 && loggedIn ? (
            <ul>
              {currentUserCart.map((property) => (
                <li className="relative border border-btnColor">
                  <div>
                    <div className="flex justify-between items-center px-2 pt-2">
                      <img className="max-h-24 rounded-lg" src={property.pic} />
                      <p>{property.bedrooms}</p>
                      <p>{property.size}</p>
                    </div>
                    <p className="text-btnColor flex justify-end pb-1 px-3 font-bold">{(+property.price).toLocaleString()}</p>
                    <img 
                      onClick={() => removeProduct(property.id)}
                      src={proppic.bin}
                      className="absolute right-0 top-0 max-h-6 hover:cursor-pointer p-1 bg-btnColor hover:bg-btn-HColor"
                    />
                  </div>
                </li>
              ))}
              <div className="p-2 text-btnColor text-lg font-bold">
                <p className="float-right">Your Total is {total.toLocaleString()}</p>
              </div>
            </ul>
          ) : (
            <p className="text-t-white text-lg text-center">Cart is Empty</p>
            
          )}
        </div>
        
        
      </div>
    </>
  );
}
export default NavBar;
