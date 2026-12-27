import React from 'react'
import axios from "axios"
import {useEffect,useState} from "react"
import { backendURL } from '../App.jsx'
import { addToCart } from '../extra/slice.jsx'
import {useDispatch} from 'react-redux'

const Products = () => {

    const [prod,setProd] = useState([])
    const dispatch = useDispatch()

    const fetchAllProducts = async () =>{
        const allProd = await axios.get(backendURL + "/api/products/getAllProducts")
        console.log("All Products",allProd)
        setProd(allProd.data.allProducts)
    }

  useEffect(()=>{
    fetchAllProducts()
  },[])

  const addInCart = (product) =>{
        dispatch(addToCart(product))
  }

  return (
    <div className="prod_cont">
        {
            prod.map((item)=>(
                <div className='product_wrap'>
                    <h2>{item.productName}</h2>
                    <img src={item.image} className="item_img" />
                    <div className='prod_content'>
                        <p className="prod_category">{item.category}</p>
                        <p className="prod_description">{item.description}</p>
                        <button className='cart_btn' onClick={()=>addInCart(item)}>Add To Cart</button>
                    </div>
                </div>
            ))
        }
    </div>
  )
}

export default Products
