import React from 'react'
import {useEffect,useState} from "react"
import axios from "axios"
import { backendURL } from '../App.jsx'

import { IoMdClose } from "react-icons/io";


const ViewProducts = () => {

  const [products,setProducts] = useState([])
  const [editProductModel,setEditProductModel] = useState(false)
  const [editProductName,setEditProductName] = useState("")
  const [editProductPrice,setEditProductPrice] = useState("")
  const [editProductDescription,setEditProductDescription] = useState("")
  const [editProductCategory,setEditProductCategory] = useState("")
  const [editProductId,setEditProductId] = useState("")
  const [image,setImage] = useState(null)
  

    const fetchProducts = async () =>{
      const fetchedData = await axios.get(backendURL + "/api/admin/getProducts")
      console.log(fetchedData.data.allProducts)
      if(fetchedData.data.success){
          setProducts(fetchedData.data.allProducts)
      }
      
    }

  useEffect(()=>{
    fetchProducts()
  },[])

  const editProduct = async (id) =>{
      setEditProductModel(true)
      setEditProductId(id)
  }

  const handlEditProductSubmit = async (e) =>{
      e.preventDefault()

      const editProductResponse = await axios.put(backendURL + `/api/admin/editProduct/${editProductId}`,{editProductName,editProductPrice,editProductCategory,editProductDescription})
      console.log("Edit Product Response" , editProductResponse)
      if(editProductResponse.data.success){
        fetchProducts()
        setEditProductName("")
        setEditProductPrice("")
        setEditProductCategory("")
        setEditProductDescription("")
        setEditProductModel(false)
      }

  }

  const deleteProduct = async (id) =>{
    const productDeletedResponse = await axios.delete(backendURL + `/api/admin/deleteProduct/${id}`)
    console.log("Product Deleted Response", productDeletedResponse)
    if(productDeletedResponse.data.success){
        fetchProducts()
    }
  }

  const handleCloseForm = () =>{
      setEditProductModel(false)
  }



  return (
    <div>
        <h2>View All Products</h2>
      <div className='allProd_Wrapper'>
        {
          products.map((prod)=>(
            <div className="product_all">
                <img src={prod.image} />
                <h4>{prod.productName}</h4>
                <p>{prod.price}</p>
                <p>{prod.category}</p>
                <p>{prod.description}</p>
                <div className='product_btn'>
                    <button className="edit_btn" onClick={()=>editProduct(prod._id)}>Edit</button>
                    <button className="delete_btn" onClick={()=>deleteProduct(prod._id)}>Delete</button>
                </div>  
            </div>  
          ))
        }
      </div>

        {
          editProductModel && (
              <div className='edit_product_wrapper'>
                <div className='edit_form_wrapper'>
                    <form onSubmit={(e)=>handlEditProductSubmit(e)} className='form_wrapper'>
                    <IoMdClose className="close_editform" onClick={()=>handleCloseForm()} />  
                    <h2>Edit Product</h2>
                    <input type="file" name="image" accept="image/*" onChange={(e) => setImage(e.target.files[0])} required />  
                    <input type="text" placeholder="Edit Product Name" className='form_inp' value={editProductName} onChange={(e)=>setEditProductName(e.target.value)} /> <br />
                    <input type="text" placeholder="Edit Product Price" className='form_inp' value={editProductPrice} onChange={(e)=>setEditProductPrice(e.target.value)} /> <br />
                    <input type="text" placeholder="Edit Product Category" className='form_inp' value={editProductCategory} onChange={(e)=>setEditProductCategory(e.target.value)} /> <br />
                    <input type="text" placeholder="Edit Product Description" className='form_inp' value={editProductDescription} onChange={(e)=>setEditProductDescription(e.target.value)} /> <br />
                    <input type="submit" value="Submit Edited Details" className='addprod_btn edit_btn' />
                    </form> 
                </div>   
              </div>
          )
        }

      
    </div>
  )
}

export default ViewProducts
