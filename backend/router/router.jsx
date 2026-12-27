const express = require("express")
const {sendOtpController,verifyOtpController,loginController} = require("../controllers/userController.jsx")
const {addProductController,getProductController,updateProductController,deleteProductController,adminLoginController} = require("../controllers/adminControllers.jsx")
const getAllProductsController = require("../controllers/productsController.jsx")
const upload = require("../extra/upload.jsx")

const router = express.Router()

// router.post("/signup",signupController)
router.post("/sendotp",sendOtpController)
router.post("/otpverify",verifyOtpController)
router.post("/login",loginController)

router.post("/addProducts",upload.single("image"),addProductController)
router.get("/getProducts",getProductController)
router.put("/editProduct/:id",upload.single("image"),updateProductController)
router.delete("/deleteProduct/:id",deleteProductController)

router.post("/adminlogin",adminLoginController)

router.get("/getAllProducts",getAllProductsController)


module.exports = router;