import {backendURL} from "../App.jsx"
import {io} from "socket.io-client"

export const createSocketConnection = () =>{
    const token = JSON.parse(localStorage.getItem("token"))
    return io(backendURL,{
        auth : {
            token
        }
    })
}