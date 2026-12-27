import './App.css'
import Admin from './pages/Admin.jsx'
import AdminLogin from "./pages/AdminLogin.jsx"
import {BrowserRouter,Routes,Route} from "react-router-dom"


export const backendURL = "http://localhost:5000"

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
