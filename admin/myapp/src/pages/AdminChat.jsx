
import React from 'react'
import {useState,useEffect} from "react"
import {createSocketConnection} from "../extra/socket.jsx"
import {useRef} from "react"


const AdminChat = () => {

    const socketRef = useRef()

    const [messages,setMessages] = useState([])
    const [selectedUserId,setSelectedUserId] = useState("")
    const [chatMessages,setChatMessages] = useState([])
    const [reply,setReply] = useState("")

    useEffect(()=>{
        const socket = createSocketConnection()
       socketRef.current = socket

       socket.on("connect",()=>{
            socket.emit("joinAdminInbox")
       })

        socket.on("newChatMessage", (data) => {

            setMessages(prev => {

                const existingUserIndex = prev.findIndex(
                    item => item.userId === data.userId
                )

                // If user already exists, update their message
                if (existingUserIndex !== -1) {

                    const updatedMessages = [...prev]

                    updatedMessages[existingUserIndex] = data

                    return updatedMessages

                }

                // If new user, create a new card
                return [...prev, data]

            })

        })

       socket.on("newMessage",(data)=>{
            setChatMessages(prev => [...prev,data])
       })

    },[])


const handleSelectUser = (userId) => {

    const socket = socketRef.current

    socket.emit("joinChat", { userId }, (response) => {

        if (response?.success) {

            setSelectedUserId(userId)

            // Load previous conversation
            setChatMessages(response.messages)


        } else {
            console.log("Unable to join chat:", response?.message)
        }
    })
}

    const handleReply = (e) => {
        e.preventDefault()

        const socket = socketRef.current

        if (!selectedUserId) {
            alert("Please select a user first")
            return
        }


        socket.emit("sendMessage", {
            userId: selectedUserId,
            text: reply
        })

        setReply("")
    }

  return (
    <div className="admin-chat-container">
        <div className="admin-chat-wrapper">
            <h2 className="support-title">Support Desk</h2>

                <div className='support_desk'>

                    <div className="incoming-messages">

                    <div className="incoming-header">
                        <h4>Incoming Messages</h4>
                        <span>{messages.length} Conversations</span>
                    </div>

                    <div className="incoming-list">

                        {messages.map((item, index) => (

                            <div className="message-user" key={item._id || index}>

                                <div className="message-user-header">
                                    <div className="user-avatar">
                                        {item.senderRole === "user" ? "U" : "A"}
                                    </div>

                                    <div className="user-info">
                                        <h5>{item.senderRole}</h5>
                                        <span>Customer Support</span>
                                    </div>
                                </div>

                                <div className="message-preview">
                                    <p>{item.text}</p>
                                </div>

                                <div className="message-footer">
                                    <button onClick={() => handleSelectUser(item.userId)}>
                                        Reply To User
                                    </button>
                                </div>

                            </div>

                        ))}

                        {messages.length === 0 && (
                            <div className="empty-inbox">
                                <p>No incoming messages yet.</p>
                            </div>
                        )}

                    </div>

                </div>

                <div className="selected-conversation">

                    <h4>Selected Conversation : {selectedUserId}</h4>

                    <div className="chat-messages">

                        {chatMessages.map((item, index) => (

                            <div
                                key={index}
                                className={`message-row ${item.senderRole === "admin" ? "admin-row" : "user-row"}`}
                            >

                                <div className={`chat-bubble ${item.senderRole === "admin" ? "admin-bubble" : "user-bubble"}`}>

                                    <span>{item.senderRole}</span>

                                    <p>{item.text}</p>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="reply-box">

                        <form onSubmit={handleReply}>

                            <input
                                type="text"
                                placeholder="Enter a Reply"
                                value={reply}
                                onChange={(e) => setReply(e.target.value)}
                            />

                            <button type="submit">Send Reply</button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    </div>
  )
}

export default AdminChat
