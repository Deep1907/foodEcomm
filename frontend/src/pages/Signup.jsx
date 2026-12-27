import {useState} from "react"
import { backendURL } from "../App.jsx"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Signup = () => {

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("") 

  const navigate = useNavigate()
  
  
  const handleSignup = async (e) =>{
    e.preventDefault()
    // const response = await axios.post(backendURL + "/api/user/signup", {name,email,password})
    // console.log("Signup Response", response)


    const response = await axios.post(backendURL + "/api/user/sendotp",{name,email,password})
    console.log("Response", response)
    if(response.data.success){
        alert("Otp Sent Successfully")
        navigate("/verifyotp",{
            state : {
                name : name,
                email : email,
                password : password
            }
        })
        setName("")
        setEmail("")
        setPassword("")
    }
    

    
 }


  return (
    <div className="wrapper wrapper_banner"> 
        <div className="container">
            <div className="signup-box">
                <form onSubmit={(e)=>handleSignup(e)}>
                    <h3>Signup Now</h3>
                    <input type="text" placeholder="Enter Your Name" value={name} onChange={(e)=>setName(e.target.value)}   /><br />
                    <input type="email" placeholder="Enter Your Email" value={email} onChange={(e)=>setEmail(e.target.value)} /><br />
                    <input type="password" placeholder="Enter Your Password" value={password} onChange={(e)=>setPassword(e.target.value)} /><br />
                    <input type="submit" value="Signup Now" className="btn" />
                </form>
            </div>
        </div>
    </div>
  )
}

export default Signup
