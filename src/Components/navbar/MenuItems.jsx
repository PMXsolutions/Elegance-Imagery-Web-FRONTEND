import Dropdown from "./Dropdown";
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";


const MenuItems = ({ items, depthLevel }) => {
  const [dropdown, setDropdown] = useState < boolean > (false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (event) => {
      if (dropdown && ref.current && !ref.current.contains(event.target)) {
        setDropdown(false);
      }
    };

    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);

    return () => {
      // Cleanup the event listener
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [dropdown]);


  const onMouseEnter = () => {
    setDropdown(true);
  };

  const onMouseLeave = () => {
    setDropdown(false);
  };

  const toggleDropdown = () => {
    setDropdown((prev) => !prev);
  };

  const closeDropdown = () => {
    dropdown && setDropdown(false);
  };

  const location = useLocation();
  const pathName = location.pathname;
  return (
    <li
      className={`${pathName && pathName === items.url ? "border-b-2 border-primary text-primary bg-gray-50" : ""} menu-items shrink-0   text-sm  hover:border-gray-300 hover:text-gray-700 font-semibold text-gray-600`}
      ref={ref}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={() => {
        closeDropdown

      }}
    >
      {items.url && items.submenu ? (
        <>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={dropdown ? "true" : "false"}
            onClick={() => toggleDropdown()}
          >
            <Link to={items.url}>{items.title}</Link>
            {depthLevel > 0 ? <span>&raquo;</span> : <span className="arrow" />}
          </button>
          <Dropdown depthLevel={depthLevel} submenus={items.submenu} dropdown={dropdown} />
        </>
      ) : !items.url && items.submenu ? (
        <>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={dropdown ? "true" : "false"}
          >
            {items.title}
            {depthLevel > 0 ? <span>&raquo;</span> :

              <span className="arrow " />

            }
          </button>
          <Dropdown depthLevel={depthLevel} submenus={items.submenu} dropdown={dropdown} />
        </>
      ) : (

        <Link to={items.url}>{items.title}</Link>
      )}
    </li>
  );
};

export default MenuItems;
