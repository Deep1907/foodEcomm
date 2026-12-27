import React from 'react'
import {useState} from "react"
import axios from "axios"
import { backendURL } from '../App.jsx'
import { useLocation,useNavigate } from 'react-router-dom'

const VerifyOtp = () => {

    const [num1,setNum1] = useState("")
    const [num2,setNum2] = useState("")
    const [num3,setNum3] = useState("")
    const [num4,setNum4] = useState("")
    const [num5,setNum5] = useState("")
    const [num6,setNum6] = useState("")

    const location = useLocation()

    const navigate = useNavigate()

    const name = location.state.name
    const email = location.state.email
    const password = location.state.password


    const handleOtpSubmit = async (e) =>{
        e.preventDefault()
        const otpVal = [num1,num2,num3,num4,num5,num6].join("")
        const response = await axios.post(backendURL + "/api/user/otpverify",{otpVal,name,email,password})
        console.log("Verify Otp Response", response)
        if(response.data.success){
            setNum1("")
            setNum2("")
            setNum3("")
            setNum4("")
            setNum5("")
            setNum6("")
            navigate("/login")
        }
    }
    

  return (
    <div className="otp">
        <div className="container">
            <div className="otp_wrapper">
                <h2>Signup OTP Verification</h2>
                <div className="otp_box">
                    <div className='otp_cont'>
                        <form onSubmit={(e)=>handleOtpSubmit(e)}>
                            <div className="otp_wrp">
                                <input
                                    type="text"
                                    maxLength={1}
                                    pattern="[0-9]"
                                    placeholder="0"
                                    value={num1}
                                    onChange={(e)=>setNum1(e.target.value)}
                                />
                                <input
                                    type="text"
                                    maxLength={1}
                                    pattern="[0-9]"
                                    placeholder="0"
                                    value={num2}
                                    onChange={(e)=>setNum2(e.target.value)}
                                />
                                <input
                                    type="text"
                                    maxLength={1}
                                    pattern="[0-9]"
                                    placeholder="0"
                                    value={num3}
                                    onChange={(e)=>setNum3(e.target.value)}
                                />
                                <input
                                    type="text"
                                    maxLength={1}
                                    pattern="[0-9]"
                                    placeholder="0"
                                    value={num4}
                                    onChange={(e)=>setNum4(e.target.value)}
                                />
                                <input
                                    type="text"
                                    maxLength={1}
                                    pattern="[0-9]"
                                    placeholder="0"
                                    value={num5}
                                    onChange={(e)=>setNum5(e.target.value)}
                                />
                                <input
                                    type="text"
                                    maxLength={1}
                                    pattern="[0-9]"
                                    placeholder="0"
                                    value={num6}
                                    onChange={(e)=>setNum6(e.target.value)}
                                />
                            </div>
                            <input type="submit" value="Verify Otp" className="btn verify_btn_otp" />
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default VerifyOtp
