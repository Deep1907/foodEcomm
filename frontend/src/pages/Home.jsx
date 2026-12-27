import React from 'react'
import {useEffect,useState} from "react"
import { useNavigate } from 'react-router-dom'
import {useLocation} from "react-router-dom"
import {useRef} from "react"
import {createSocketConnection} from "../extra/socket.jsx"

import Products from './Products.jsx'


const Home = () => {

  const [query,setQuery] = useState("")
  const [messages,setMessages] = useState([])

  const navigate = useNavigate()
  const location = useLocation()
  const loggedInUser = location.state?.user

  const socketRef = useRef()
  useEffect(()=>{
      const socket = createSocketConnection()
      socketRef.current = socket

      socket.on("connect",()=>{
          socket.emit("joinChat",{
            userId : loggedInUser._id
          },(response)=>{
            console.log("User Joined Chat",response)
          })
      })

      socket.on("newMessage",(data)=>{
        console.log("New Message",data)
        setMessages(prev => [...prev,data])
      })

      socket.on("disconnect",(reason)=>{
        console.log("Disconnected", reason)
      })

      return () =>{
        socket.disconnect()
      }

  },[loggedInUser._id])

  const handleQueryMessage = (e) =>{
      e.preventDefault()
      if(!socketRef.current?.connected){
        return;
      }
      socketRef.current.emit("sendMessage",{
          userId : loggedInUser._id,
          text : query
      })
      setQuery("")
  }



  const logoutHandler = () =>{
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <div>
        <h2>Home Page</h2>
        <button onClick={()=>logoutHandler()}>Logout</button>
        <h2>{loggedInUser?.name}</h2>


        <div className='chat'>
            <form onSubmit={(e)=>handleQueryMessage(e)}>
                <h3>Any Query ? Message Here</h3>
                <hr />
                <div>
                    <div>
                        {
                          messages.map((item,index)=>(
                              <div key={index}>
                                  <p>{item.senderRole}</p>
                                  <p>{item.text}</p>
                              </div>
                          ))
                        }
                    </div>
                    <div className='chat_inp_box'>
    
                          <input type="text" placeholder="Send Message" value={query} onChange={(e)=>setQuery(e.target.value)}/>
                          <button className='chat_btn'>Send Message</button>
                        
                    </div>
                </div>
            </form>    
        </div>

        <Products />

    </div>
  )
}

export default Home
