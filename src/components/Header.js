import React from "react";
import { Search, Heart, ShoppingBag, User } from "lucide-react";

const Header = () => {
  return (
    <header className="site-header sticky-header">
      <div className="container header-inner">

        <div className="hdr-icons left-icons">
          <img src="/assets/Logo.png"/>
        </div>

        <div className="logo-center">
          <div className="logo-text-large">LOGO</div>
        </div>

        <div className="hdr-icons right-icons">
           <button className="icon-btn" aria-label="search">
            <Search size={20} />
          </button>
          <button className="icon-btn" aria-label="wishlist">
            <Heart size={20} />
          </button>
          <button className="icon-btn" aria-label="bag">
            <ShoppingBag size={20} />
          </button>
          <button className="icon-btn" aria-label="account">
            <User size={20} />
          </button>
          <div className="lang">ENG ▾</div>
        </div>
      </div>

      <nav className="nav-row">
        <div className="container nav-inner">
          <a href="#">SHOP</a>
          <a href="#">SKILLS</a>
          <a href="#">STORIES</a>
          <a href="#">ABOUT</a>
          <a href="#">CONTACT US</a>
        </div>
      </nav>
    </header>
  );
}

export default Header;