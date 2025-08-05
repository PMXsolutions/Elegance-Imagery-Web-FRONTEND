import MobileMenuItems from "./MobileMenuItems";


const MobileDropdown = ({ submenus, dropdown, depthLevel, setShowMenu, showMenu }) => {
  depthLevel = depthLevel + 1;
  const dropdownClass = depthLevel > 1 ? "dropdown-submenu" : "";

  return (
    <ul className={`dropdown ${dropdownClass} ${dropdown ? "show" : ""}`}>
      {submenus.map((submenu, index) => (
        <MobileMenuItems items={submenu} key={index} depthLevel={depthLevel} setShowMenu={setShowMenu} showMenu={showMenu} />
      ))}
    </ul>
  );
};

export default MobileDropdown;
