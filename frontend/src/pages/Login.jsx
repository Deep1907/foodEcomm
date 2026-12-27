import {useState} from "react"
import { backendURL } from "../App.jsx"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Login = () => {

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("") 

  const navigate = useNavigate()
  
  
  const handleLogin = async (e) =>{
    e.preventDefault()

    const response = await axios.post(backendURL + "/api/user/login",{email,password})
    console.log("Login Response", response.data.userExists._id)
    if(response.data.success){
        localStorage.setItem("token",JSON.stringify(response.data.token))
        navigate("/",{
            state : {
                user : response.data.userExists
            }
        })
        setEmail("")
        setPassword("")
    }
    
 }


  return (
    <div className="wrapper wrapper_banner"> 
        <div className="container">
            <div className="signup-box">
                <form onSubmit={(e)=>handleLogin(e)}>
                    <h3>Login Now</h3>
                    <input type="email" placeholder="Enter Your Email" value={email} onChange={(e)=>setEmail(e.target.value)} /><br />
                    <input type="password" placeholder="Enter Your Password" value={password} onChange={(e)=>setPassword(e.target.value)} /><br />
                    <input type="submit" value="Login Now" className="btn" />
                </form>
            </div>
        </div>
    </div>
  )
}

export default Login

