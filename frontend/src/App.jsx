import {BrowserRouter,Routes,Route} from "react-router-dom"
import './App.css'
import Home from "./pages/Home.jsx"
import Signup from "./pages/Signup.jsx"
import Login from "./pages/Login.jsx"
import VerifyOtp from "./pages/VerifyOtp.jsx"

import ProtectedRoute from "./components/ProtectedRoute.jsx"
import Navbar from "./components/Navbar.jsx"

export const backendURL = "https://foodecomm.onrender.com"
import { Provider } from "react-redux"
import { store } from "./store/store.jsx"
import Cart from "./pages/Cart.jsx"

function App() {

  return (
    <>
      <Provider store={store}>
          <BrowserRouter>
            <Navbar />
            <Routes>
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/verifyotp" element={<VerifyOtp />} />
                  <Route path="/cart" element={<Cart />} />

                  <Route element={<ProtectedRoute />}>
                      <Route path="/" element={<Home />} />
                  </Route>
            </Routes>
          </BrowserRouter>
      </Provider>
    </>
  )
}

export default App
