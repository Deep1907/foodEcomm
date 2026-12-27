const productsModel = require("../models/Products.jsx")

const getAllProductsController = async (req,res) =>{
    try{
        const allProducts = await productsModel.find({})
        return res.status(200).json({success:true,message:"All Products Fetched Successfully",allProducts})
    }catch(err){
        console.log(err)
    }
}

module.exports = getAllProductsController;