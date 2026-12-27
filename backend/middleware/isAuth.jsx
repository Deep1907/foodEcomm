const jwt = require("jsonwebtoken")
const userModel = require("../models/users.jsx")

const isAuth = async (req,res,next) =>{
    try{
        const token = req.headers.authorization?.split(" ")[1]
        const decoded = await jwt.verify(token,"JWT_SECRET")

        const user = await userModel.findById(decoded.id)

        req.user = user
        next()

    }catch(err){
        console.log("Authorization Error", err)
    }
}

module.exports = isAuth