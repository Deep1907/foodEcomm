import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { useState,useEffect } from 'react'
import { incQty,decQty } from '../extra/slice.jsx'


const Cart = () => {
  const [cart,setCart] = useState([]) 
  const cartItems = useSelector((store) => store.cart.cartItems)  

  const dispatch = useDispatch()

  const increaseQty = (cartItem) =>{
         dispatch(incQty(cartItem))
  }

  const decreaseQty = (cartItem) =>{
        dispatch(decQty(cartItem))
  }


  const total = cartItems.reduce((acc,prd)=>{
        return acc + (prd.qty * prd.price)
  },0)
  
        
  
        
  





  return (
    <div className='cart'>
        <div className="cartItem">
            {

                cartItems.length > 0 ? (
                    cartItems.map((item)=>(
                            <div className="cart_box">
                                <h2 className="cartProductName">{item.productName}</h2>
                                <img src={item.image} className='cart_img' alt="" />
                                <p className='cart_prc'>Rs. {item.price * item.qty}</p>
                                <div className="qty">
                                    <button className="minus_qty" onClick={()=>decreaseQty(item)}>-</button>
                                    <p className="itemQty">{item.qty}</p>
                                    <button className="plus_qty" onClick={()=>increaseQty(item)}>+</button>
                                </div>
                            </div>
                    )) 
                ) : (
                    <div>
                        <h2>No Items In Cart</h2>
                    </div>    
                )

               
            }
        </div>

        <div className='amt_cart'>
            <h3>Total Amount : Rs. {total}</h3>

            <button className='pay_btn'>Pay Now</button>
        </div>
        
    </div>
  )
}

export default Cart
