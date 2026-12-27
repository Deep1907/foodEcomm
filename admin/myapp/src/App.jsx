import './App.css'
import Admin from './pages/Admin.jsx'
import AdminLogin from "./pages/AdminLogin.jsx"
import {BrowserRouter,Routes,Route} from "react-router-dom"


export const backendURL = "https://foodecomm.onrender.com"

function App() {
  return (
    <>
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<AdminLogin />} />
              <Route path="/admin" element={<Admin />} />
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
