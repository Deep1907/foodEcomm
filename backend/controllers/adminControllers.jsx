const jwt = require("jsonwebtoken")
const cloudinary = require("../extra/cloudinary.jsx")
const productsModel = require("../models/Products.jsx")

const addProductController = async (req, res) => {
    try {
        const { productName, price, category, description } = req.body

        if (!productName || !price || !category || !description || !req.file) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        // Upload image to Cloudinary
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {
                    folder: "Ecomm"
                },
                (error, result) => {
                    if (error) {
                        return reject(error)
                    }
                    resolve(result)
                }
            ).end(req.file.buffer)
        })

        console.log("Cloudinary Result:", result)

        // Save product in MongoDB
        const product = await productsModel.create({
            productName,
            price,
            category,
            description,
            image: result.secure_url
        })

        return res.status(201).json({
            success: true,
            message: "Products Added Successfully",
            product
        })

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

const getProductController = async (req,res) =>{
    try{
        const allProducts = await productsModel.find({})
        return res.status(200).json({success:true,message:"All Products Fetched",allProducts})
    }catch(err){
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}

const updateProductController = async (req,res) =>{
    try{
        const {editProductName,editProductPrice,editProductCategory,editProductDescription} = req.body
        const {id} = req.params

         const updateData = {
            productName: editProductName,
            price: editProductPrice,
            category: editProductCategory,
            description: editProductDescription
        };

        if(req.file){
            const result = await new Promise((resolve,reject)=>{
                cloudinary.uploader.upload_stream(
                    {folder : "ecomm"},
                    (error,result) =>{
                        if(error){
                            return reject(error)
                        }
                        resolve(result)
                    }
                ).end(req.file.buffer)
            })

            updateData.image = result.secure_url
        }

        await productsModel.findByIdAndUpdate(id,updateData,{new:true})
        return res.status(200).json({success:true,message:"Product Updated Successfully"})
    }catch(err){
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}

const deleteProductController = async (req,res) =>{
        try{
            const {id} = req.params
            const deletedProduct = await productsModel.findByIdAndDelete(id)
            return res.status(200).json({success:true,message:"Product Deleted Successfully",deletedProduct})
        }catch(err){
            return res.status(500).json({success:false,message:"Internal Server Error"})
        }
}

const adminLoginController = async (req,res) =>{
    try{
        const {email,password} = req.body
        if(email === "admin@gmail.com" && password === "admin123"){
            const token = await jwt.sign({id : "123",role:"admin"},"JWT_SECRET",{expiresIn : "10d"})
            return res.status(200).json({success:true,message:"Admin LoggedIn Successful",token})
        }else{
            return res.status(400).json({success:false,message:"Invalid Credentials"})
        }

    }catch(err){
        return res.status(500).json({success:false,message:"Invalid Server Error"})
    }
}

module.exports = { addProductController,getProductController,updateProductController,deleteProductController,adminLoginController }
