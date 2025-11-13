import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Header navigation and dynamic cart count
const Header = () => {
  const totalQty = useSelector(state => state.cart.totalQty);
  const location = useLocation();

  return (
    <header className="header">
      <nav>
        <Link to="/products" className={location.pathname === "/products" ? "active" : ""}>Products</Link>
        <Link to="/cart" className={location.pathname === "/cart" ? "active" : ""}>
          Cart
          <span className="cart-icon">
            🛒
            <span className="cart-count">{totalQty}</span>
          </span>
        </Link>
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
      </nav>
    </header>
  );
};

export default Header;
