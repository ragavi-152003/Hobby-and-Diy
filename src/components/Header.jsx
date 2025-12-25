import React, { useState, useContext } from "react";
import {
  Search,
  PersonOutline,
  FavoriteBorder,
  ShoppingBagOutlined,
  Menu,
  Close,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import LoginPopup from "./LoginPopup";
import { CartContext } from "../context/CartContext";

const Header = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cartItems } = useContext(CartContext);

  return (
    <div className="main-header">
      <div className="container header-grid">

        {/* LEFT */}
        <div className="header-left">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-youtube"></i>
        </div>

        {/* CENTER */}
        <div className="header-center">
          <h2 className="logo-text">
            HOOBBY <span>DIY</span>
          </h2>
        </div>

        {/* RIGHT */}
        <div className="header-right">
          <Search />
          <PersonOutline onClick={() => setShowLogin(true)} />
          <FavoriteBorder onClick={() => navigate("/wishlist")} />

          <div className="cart-icon" onClick={() => navigate("/cart")}>
            <ShoppingBagOutlined />
            {cartItems.length > 0 && (
              <span className="cart-count">{cartItems.length}</span>
            )}
          </div>

          {/* HAMBURGER */}
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <Close /> : <Menu />}
          </div>
        </div>
      </div>

      {/* MOBILE NAVBAR LIST */}
      {menuOpen && (
        <div className="mobile-menu">
          <p onClick={() => { navigate("/"); setMenuOpen(false); }}>Home</p>
          <p onClick={() => { navigate("/category/wood"); setMenuOpen(false); }}>
            Wood Craft
          </p>
          <p onClick={() => { navigate("/category/paper"); setMenuOpen(false); }}>
            Paper Craft
          </p>
          <p onClick={() => { navigate("/category/painting"); setMenuOpen(false); }}>
            Painting
          </p>
          <p onClick={() => { navigate("/category/acrylic"); setMenuOpen(false); }}>
            Acrylic&Burshes
          </p>
          <p onClick={() => { navigate("/Canvas"); setMenuOpen(false); }}>
            Canvas
          </p>
        </div>
      )}

      {showLogin && <LoginPopup onClose={() => setShowLogin(false)} />}
    </div>
  );
};

export default Header;

