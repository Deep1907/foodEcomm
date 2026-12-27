
import React, { useState,useRef } from 'react'
import { backendURL } from '../App.jsx'
import axios from "axios"

const AddProducts = () => {
    const [productName, setProductName] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [description, setDescription] = useState("")
    const [image, setImage] = useState(null)
    const imageInputRef = useRef(null)

    const handleAddProduct = async (e) => {
        e.preventDefault()

        try {
            const formData = new FormData()

            formData.append("productName", productName)
            formData.append("price", price)
            formData.append("category", category)
            formData.append("description", description)
            formData.append("image", image)

            const response = await axios.post(
                backendURL + "/api/admin/addProducts",
                formData
            )

            if(response.data.success){
                setProductName("")
                setPrice("")
                setCategory("")
                setDescription("")
                setImage("")

                imageInputRef.current.value = ""
            }

            console.log("Add Products Response:", response.data)

        } catch (error) {
            console.log(
                "Add Product Error:",
                error.response?.data || error.message
            )
        }
    }

    return (
        <div className='addProduct'>
            <form onSubmit={handleAddProduct}>
                <h2>Add Products</h2>

                <input
                    type="file"
                    name="image"
                    accept="image/*"
                     ref={imageInputRef}
                    onChange={(e) => setImage(e.target.files[0])}
                    required
                />
                <br />

                <input
                    type="text"
                    placeholder="Enter Product Name"
                    className='form_inp'
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                />
                <br />

                <input
                    type="number"
                    placeholder="Enter Price"
                    className='form_inp'
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
                <br />

                <input
                    type="text"
                    placeholder="Enter Category"
                    className='form_inp'
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />
                <br />

                <input
                    type="text"
                    placeholder="Enter Description"
                    className='form_inp'
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <br />

                <input
                    type="submit"
                    value="Add Products"
                    className='addprod_btn'
                />
            </form>
        </div>
    )
}

export default AddProducts
