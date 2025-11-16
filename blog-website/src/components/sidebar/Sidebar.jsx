import React from 'react'
import './sidebar.css'

const Sidebar = () => {
  return (
    <div className='sidebar'>
      <div className="sidebarItem">
        <span className="sidebarTitle">ABOUT ME</span>
        <img src='https://tse4.mm.bing.net/th/id/OIP.86MZCSzXHd5JKFO6yCrJSgHaLt?pid=Api&P=0&h=220' alt='me' />
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint fuga reiciendis nihil dignissimos. Laborum culpa perferendis itaque corporis !</p>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle">CATEGORIES</span>
        <ul className="sidebarList">
            <li className="sidebarListitem">Life</li>
            <li className="sidebarListitem">Music</li>
            <li className="sidebarListitem">Style</li>
            <li className="sidebarListitem">Sport</li>
            <li className="sidebarListitem">Tech</li>
            <li className="sidebarListitem">Cinema</li>
        </ul>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle">FOLLOW US </span>
        <div className="sidebarSocial">
             <i className="sidebarIcon fab fa-facebook-square"></i>
            <i className="sidebarIcon fab fa-twitter-square"></i>
            <i className=" sidebarIcon fab fa-pinterest-square"></i>
            <i className="sidebarIcon fab fa-instagram-square"></i>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
