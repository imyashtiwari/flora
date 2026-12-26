import React, { useContext } from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart from '../Assets/cart.png';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = React.useState("Shop");
  const { getTotalCartItems } = useContext(ShopContext) || {};
  const totalCartItems =
    typeof getTotalCartItems === 'function' ? getTotalCartItems() : 0;

  return (
    <div className='navbar'>
      <div className='Nav_logo'>
        <img src={logo} alt="logo" />
        <ul className="nav-menu">
          <p>
            FLORA
          </p>
          <li onClick={() => setMenuOpen("Shop")}>
            <Link style={{ textDecoration: 'none' }} to="/">Shop</Link>
            {menuOpen === "Shop" ? <hr /> : <></>}
          </li>
          <li onClick={() => setMenuOpen("Men")}>
            <Link style={{ textDecoration: 'none' }} to="/Mens">Men</Link>
            {menuOpen === "Men" ? <hr /> : <></>}
          </li>
          <li onClick={() => setMenuOpen("Women")}>
            <Link style={{ textDecoration: 'none' }} to="/Womens">Women</Link>
            {menuOpen === "Women" ? <hr /> : <></>}
          </li>
          <li onClick={() => setMenuOpen("Kids")}>
            <Link style={{ textDecoration: 'none' }} to="/Kids">Kids</Link>
            {menuOpen === "Kids" ? <hr /> : <></>}
          </li>
        </ul>
        <div className="nav-login-cart">
          <Link to="/Login"><button>Login</button></Link>
          <Link to="/Cart" className="nav-cart-link" aria-label="Cart">
            <img src={cart} alt="cart" />
            <span className="nav-cart-count">{totalCartItems}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
