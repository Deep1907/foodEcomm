import React from 'react'
import { Link } from 'react-router-dom'
import { MdMenu } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { useState } from 'react';
import { FaCartArrowDown } from "react-icons/fa";
import { useSelector } from 'react-redux';

const Navbar = () => {
  
   const [showMenuBar,setShowMenuBar] = useState(true)

   const cartItems = useSelector(store => store.cart.cartItems)
    
  return (
    <div className='navbar'>
        <div className='container'>
            <div className='navbar_wrapper'>
                <div className='logo'>Foody.</div>
                {/* desktop */}
                <div className='menu'>
                    <ul>
                        <li><Link to="/" className='link_menu'>Home</Link></li>
                        <li><Link to="" className='link_menu'>About Us</Link></li>
                        <li><Link to="" className='link_menu'>Services</Link></li>
                        <li><Link to="" className='link_menu'>Contact Us</Link></li>
                    </ul>
                </div>
                {/* mobile */}
                {
                    !showMenuBar && <div className='menu_mobile'>
                        <ul>
                            <li><Link to="/" className='link_menu'>Home</Link></li>
                            <li><Link to="" className='link_menu'>About Us</Link></li>
                            <li><Link to="" className='link_menu'>Services</Link></li>
                            <li><Link to="" className='link_menu'>Contact Us</Link></li>
                        </ul>
                    </div>
                }
                
                <div className='navbar_btn'>
                    <button>Call Us</button>
                    <Link to="/cart">
                    <div className="cart_icon">
                        <FaCartArrowDown />
                        <span>{cartItems.length}</span>
                    </div>
                    </Link>
                </div>

                <div className="menubar">
                    {
                        showMenuBar ? (
                            <MdMenu className='menubar_icon' onClick={()=>setShowMenuBar(false)} />
                        ) : (
                            <IoMdClose className='menubar_icon' onClick={()=>setShowMenuBar(true)} />
                        )  
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar
