import AddProducts from './AddProducts.jsx'
import ViewProducts from './ViewProducts.jsx'
import AdminChat from './AdminChat.jsx'
import {useState} from "react"

const Admin = () => {

    const [activeTab,setActiveTab] = useState(0)

    const dataTitle = [
        {
            title : "Add Products",
            component : AddProducts
        },
        {
            title : "View Products",
            component : ViewProducts
        },
        {
            title : "Admin Chat",
            component : AdminChat
        }
    ]

    const ActiveTabComponent = dataTitle[activeTab].component


  return (
    <div className='admin_wrapper'>
        <div className='admin_tab'>
            <div className='admin_title'>
                {
                    dataTitle.map((item,idx)=>(
                        <div onClick={()=>setActiveTab(idx)} className={`admin_cont ${activeTab === idx ? "active" : ""}`}>
                            <p>{item.title}</p>
                        </div>
                    ))
                }
            </div>
            <div className='admin_component'>
                <ActiveTabComponent />
            </div>
        </div>
    </div>
  )
}

export default Admin
