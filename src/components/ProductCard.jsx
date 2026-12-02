import React from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AddToCart } from "../utils";
import { useEffect } from "react";
import { Meszidzs } from "./Meszidzs";
import { useState } from "react";

export const ProductCard = ({id,brand,title,price,rating,thumbnail,description,categ_name,filtered}) => {

  const {refreshCart} = useContext(CartContext)
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  
  const handleError=(e)=>e.target.src="/noImage.jpg"

  const  HandelAddToCart = async() => {
    try {
      const data = await AddToCart(id,1)
      refreshCart()
      data && console.log(data.msg);
      setMsg('Sikeres Hozzáadás!!')
      
    } catch (error) {
      console.log(error);
      setError(error)
    }
  }
  
  return (
    <div className="card bg-white w-62 h-100 shadow-sm text-black">
      <figure>
        <img  className="w-full h-full object-contain" src={thumbnail}  alt={title}  onError={handleError}/>
      </figure>
      <div className="card-body">
        <h2 className="card-title flex justify-between"><span>{title}</span> <span  className="text-[12px] text-purple-800" >{brand}</span></h2>
        {!filtered &&<p className="text-secondary text-[10px]">{categ_name}</p>}
        <p className="text-[12px]">{description}</p>
        <div className="flex justify-between">
          <p>Price:<b> {price}$</b></p>
          <p  className=" w-fit text-end text-[12px] text-purple-800" >Rating: <b> {rating}</b></p>
        </div>
        <div className="card-actions justify-end">
          <button className="btn btn-primary" onClick={HandelAddToCart}>Kosárba</button>
        </div>
        {msg && <Meszidzs {...{msg,setMsg,error}}/>}
      </div>
    </div>
  );
};
