const mongoose = require("mongoose")

const ProductsSchema = new mongoose.Schema({
    productName : {
        type : String,
        required : true
    },
    price : {
        type : String,
        required : true
    },
    category : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    image : {
        type : String,
        required : true
    }
})

const productsModel = mongoose.model("products",ProductsSchema)

module.exports = productsModel;