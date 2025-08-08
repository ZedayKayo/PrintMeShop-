import logo from '/src/assets/logo.png'
import searchImage from '/src/assets/search.png'
import userImage from '/src/assets/user.png'
import shoppingCartImage from '/src/assets/shopping-cart.png'
import { useState } from "react";
import '/src/styles/Header.css'
function Header() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };
    return (
        <header className="bg-primary text-white">
            {/* Navbar */}
            <nav className="navbar navbar-dark bg-dark">
                <div className="container d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                        <a className="navbar-brand d-flex align-items-center gap-2" href="#">
                            <img src={logo} alt="Logo" height="30" />
                            <span>MyShop</span>
                        </a>
                    </div>
                    {/* visible only in desktop (lg and above) */}
                    <ul className="navbar-nav d-none d-lg-flex flex-row gap-3" >
                        <li className="nav-item">
                            <a className="nav-link nav-underline-hover" style={{fontWeight:"600"}} href="#">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link nav-underline-hover" style={{fontWeight:"600"}} href="#">Categories</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link nav-underline-hover" style={{fontWeight:"600"}} href="#">Products</a>
                        </li>
                        {/* More nav items */}
                    </ul>
                    <div className="d-flex gap-3 align-items-center">
                        <i className="bi bi-search" ></i>
                        <i className="bi bi-cart"></i>
                        <i className="bi bi-person"></i>
                    </div>

                    <button
                        className="btn btn-outline-light me-2 d-lg-none"
                        onClick={toggleSidebar}
                    >

                        <i className="bi bi-list" style={{ fontSize: '1.2rem' }}></i>
                    </button>
                </div>
            </nav>

            {/* Sidebar Overlay */}
            <div className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`} onClick={toggleSidebar}></div>

            {/* Sidebar */}
            <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
                <button
                    className="btn-close btn-close-white mt-3 ms-auto me-3 "
                    onClick={toggleSidebar}
                    style={{ paddingLeft: '35px' }}
                ></button>
                <ul className="list-unstyled p-4 mt-4">
                    <li>
                        <a
                            style={{
                                borderBottom: "2px solid #aaa3a177",
                                paddingLeft: '10px',
                                paddingBottom:"7px",
                                marginBottom:"20px"
                            }}
                            className="nav-underline-hover nav-link text-white" href="#">🏠 Home</a>
                    </li>
                    <li >
                        <a 
                            style={{
                                borderBottom: "2px solid #aaa3a177",
                                paddingLeft: '10px',
                                paddingBottom:"7px",
                                marginBottom:"20px"
                            }}
                            className="nav-underline-hover nav-link text-white" href="#">🛒 Products</a>
                    </li>
                    <li>
                        <a
                            
                            style={{
                                borderBottom: "2px solid #aaa3a177",
                                paddingLeft: '10px',
                                paddingBottom:"7px",
                                marginBottom:"20px"
                            }}
                            className="nav-underline-hover nav-link text-white" href="#">🧾 Orders</a>
                    </li>
                    <li>
                        <a 
                            style={{
                                borderBottom: "2px solid #aaa3a177",
                                paddingLeft: '10px',
                                paddingBottom:"7px",
                                marginBottom:"20px"
                            }}
                            className="nav-underline-hover nav-link text-white" href="#">👤 Profile</a>
                    </li>
                </ul>
            </div>
        </header>
    );
}

export default Header