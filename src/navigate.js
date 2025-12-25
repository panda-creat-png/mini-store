import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import './navigate.css'

const Navigate = () => {
  const [menuUse, setMenuUse] = useState(true)
  const navigate = useNavigate()

  const menuBar = () => setMenuUse(!menuUse)

  const cart = () => {
    const user_id = localStorage.getItem("9ouenbcvgetywMhIOEJD")
    navigate(user_id ? '/cart' : '/login')
  }

  const menuIcon = menuUse
    ? 'https://cdn-icons-png.flaticon.com/128/5036/5036960.png'
    : 'https://cdn-icons-png.flaticon.com/128/10288/10288720.png'

  const classname = menuUse ? 'true' : 'false'

  return (
    <nav className="nav">
      <h1 className="logo">shopper.com</h1>

      {/* DESKTOP LINKS */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/login">Login</Link>
      </div>

      {/* MENU BUTTON */}
      <div className="menubar" onClick={menuBar}>
        <img src={menuIcon} alt="menu" />
      </div>

      {/* SIDE MENU */}
      <div className="menus" id={classname}>
        <Link to="/" onClick={menuBar}>
          <img src="https://cdn-icons-png.flaticon.com/128/25/25694.png" />
          <p>Home</p>
        </Link>

        <Link to="/signup" onClick={menuBar}>
          <img src="https://cdn-icons-png.flaticon.com/128/7542/7542128.png" />
          <p>Signup</p>
        </Link>

        <Link to="/login" onClick={menuBar}>
          <img src="https://cdn-icons-png.flaticon.com/128/14575/14575259.png" />
          <p>Login</p>
        </Link>

        <Link to="/mobile" onClick={menuBar}>
          <img src="https://cdn-icons-png.flaticon.com/128/1551/1551353.png" />
          <p>Mobile</p>
        </Link>

        <Link to="/laptop" onClick={menuBar}>
          <img src="https://cdn-icons-png.flaticon.com/128/99/99488.png" />
          <p>Laptop</p>
        </Link>

        <Link to="/toys" onClick={menuBar}>
          <img src="https://cdn-icons-png.flaticon.com/128/3171/3171959.png" />
          <p>Toys</p>
        </Link>

        <Link to="/cart" onClick={menuBar}>
          <img src="https://cdn-icons-png.flaticon.com/128/4290/4290722.png" />
          <p>Cart</p>
        </Link>

        <a
          href="https://github.com/panda-creat-png"
          target="_blank"
          rel="noreferrer"
        >
          <img src="https://cdn-icons-png.flaticon.com/128/4460/4460756.png" />
          <p>Support</p>
        </a>
      </div>

      {/* CART ICON */}
      <FaShoppingCart className="cart" onClick={cart} />
    </nav>
  )
}

export default Navigate
