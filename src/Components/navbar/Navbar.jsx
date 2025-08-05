import React from "react";
import MenuItems from "./MenuItems";
import { menuItemsData } from "./menuItemsData";

const Navbar2 = () => {
  const depthLevel = 0;

  return (
    <nav className="desktop-nav">
      <ul className="menus ">
        {menuItemsData.map((menu, index) => (
          <MenuItems items={menu} key={index} depthLevel={depthLevel} />
        ))}
      </ul>
    </nav>
  );
};

export default Navbar2;
