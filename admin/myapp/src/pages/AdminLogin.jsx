import {useState} from "react"
import axios from "axios"
import { backendURL } from "../App.jsx"
import {useNavigate} from "react-router-dom"


const AdminLogin = () =>{

    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const navigate = useNavigate()

    
    const handleAdminLogin = async (e) =>{
        e.preventDefault()
        const adminResponse = await axios.post(backendURL + "/api/admin/adminlogin",{email,password})
        console.log("Admin Response", adminResponse)
        if(adminResponse.data.success){
            localStorage.setItem("adminToken",adminResponse.data.token)
            navigate("/admin")
        }
    }



    return (
        <>
            <div className="wrapper wrapper_banner"> 
                <div className="container">
                    <div className="signup-box">
                        <form onSubmit={(e)=>handleAdminLogin(e)}>
                            <h3>Admin Login Now</h3>
                            <input type="email" placeholder="Enter Your Email" value={email} onChange={(e)=>setEmail(e.target.value)} /><br />
                            <input type="password" placeholder="Enter Your Password" value={password} onChange={(e)=>setPassword(e.target.value)} /><br />
                            <input type="submit" value="Admin Login Now" className="btn" />
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default AdminLogin;