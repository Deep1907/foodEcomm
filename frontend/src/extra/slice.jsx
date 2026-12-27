import { createSlice } from "@reduxjs/toolkit"; 

const ProductSlice = createSlice({
    name : "cart",
    initialState : {
        cartItems : []
    },
    reducers : {
        addToCart : (state,action) =>{
            const existingItems = state.cartItems.find((item)=> item._id === action.payload._id)
            if(existingItems){
                alert("Items Already Added")
            }else{
                state.cartItems.push({...action.payload,qty:1})
            } 
        },
        incQty : (state,action) =>{
            const cartData = state.cartItems.find(item => item._id === action.payload._id)
            cartData.qty = cartData.qty + 1
        },
        decQty : (state,action) =>{
            const cartData = state.cartItems.find(item => item._id === action.payload._id)
            if(cartData.qty <= 1){
                cartData.qty = 1
            }else{
                cartData.qty = cartData.qty - 1
            }

        }
         
    }
})

export const {addToCart,incQty,decQty} = ProductSlice.actions  
export default ProductSlice.reducer