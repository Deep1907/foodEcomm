import {configureStore} from "@reduxjs/toolkit"
import cartReducer from "../extra/slice.jsx"

export const store = configureStore({
    reducer : {
        cart : cartReducer
    }
})

