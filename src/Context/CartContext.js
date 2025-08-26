import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => { 
    const [cart, setCart] = useState(()=>{
        return JSON.parse(localStorage.getItem("userCart")) || [];
    })
    
    useEffect(() => {
        localStorage.setItem("userCart", JSON.stringify(cart))
    }, [cart])

    const addToCart = (selectedProperty) => {
        setCart((prevCart) => [...prevCart, selectedProperty]);
    };

    return (
        <CartContext.Provider value={{cart, setCart, addToCart}}>
            {children}
        </CartContext.Provider>
    );
};