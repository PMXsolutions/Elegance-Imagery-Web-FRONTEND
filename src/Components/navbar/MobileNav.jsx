import React, { useRef, useState } from "react";
import MobileMenuItems from "./MobileMenuItems";
import { menuItemsData } from "./menuItemsData";


const MobileNav = ({ setToggle }) => { // Define the component as a functional component with React.FC
  const depthLevel = 0;
  const [showMenu, setShowMenu] = useState(true); // Set the type for showMenu state
  const ref = useRef(null); // Set the type for ref

  // useEffect(() => {
  //   const handler = (event: MouseEvent | TouchEvent) => {
  //     if (showMenu && ref.current && !ref.current.contains(event.target as Node)) {
  //       setShowMenu(false);
  //     }
  //   };
  //   document.addEventListener("mousedown", handler);
  //   document.addEventListener("touchstart", handler);
  //   return () => {
  //     // Cleanup the event listener
  //     document.removeEventListener("mousedown", handler);
  //     document.removeEventListener("touchstart", handler);
  //   };
  // }, [showMenu]);

  return (



    <ul className="menus" ref={ref} onClick={() => setToggle(false)}>
      {menuItemsData.map((menu, index) => { // Set the type for menuItemsData
        return (
          <MobileMenuItems
            items={menu}
            key={index}
            depthLevel={depthLevel}
            showMenu={showMenu}
            setShowMenu={setShowMenu}


          />
        );
      })}
    </ul>


    // </nav>
  );
};

export default MobileNav;
