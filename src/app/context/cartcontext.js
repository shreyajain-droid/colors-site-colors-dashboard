"use client"
import { createContext,useState,useContext} from "react";

const CartContext=createContext()
export default function Cartprovider({children}){
    const[cart,setCart]=useState([]) 
    const addToCart = (product) => {
        setCart((preCart) => {
            const existingItem = preCart.find((item) => item.id === product.id);
            if (existingItem) {
                return preCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...preCart, { ...product, quantity: 1 }];
            }
        });
    };
    const Increaseqty=(id)=>{
        setCart((preCart)=>
        preCart.map((item)=>item.id==id?{...item,quantity:item.quantity+1}:item))
    }
    const Decreaseqty=(id)=>{
        setCart((preCart)=>
        preCart.map((item)=>item.id==id?{...item,quantity:item.quantity-1}:item)
        .filter(item=>item.quantity>0)
    )

    }
    const Removeitem=(id)=>{
        setCart((preCart)=>
        preCart.filter((item)=>item.id!==id))
    }
    return(
        <CartContext.Provider 
    value={{cart,addToCart,Increaseqty,Decreaseqty,Removeitem}}>
    {children}
    </CartContext.Provider>
    )

}
export const useCart = () => useContext(CartContext);