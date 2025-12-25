import React from "react";
import { Link } from "react-router-dom";

const NavMenu = () => {
  return (
    <div className="nav-menu">
      <ul className="nav-list">
        <li><Link to="/category/wood"  >Wood Craft</Link></li>
        <li><Link to="/category/paper" >Paper Craft</Link></li>
        <li><Link to="/category/painting" >Painting</Link></li>
        <li><Link to="/category/acrylic" >Acrylic & Brush</Link></li>
        <li><Link to="/canvas">Canvas</Link></li>
      </ul>
    </div>
  );
};

export default NavMenu;
