import { backendURL } from "../App.jsx";
import {io} from "socket.io-client"


export const createSocketConnection = () => {

    const admintoken = localStorage.getItem("adminToken")

    console.log("SOCKET TOKEN:", admintoken)
    console.log("TOKEN LENGTH:", admintoken?.length)
    console.log("TOKEN PARTS:", admintoken?.split(".").length)

    return io(backendURL, {
        auth: {
            token: admintoken
        }
    })
}