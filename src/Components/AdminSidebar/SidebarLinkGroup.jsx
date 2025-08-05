import React, { useState } from "react";
const SidebarLinkGroup = ({ children }) => {
  const [subOpen, setSubOpen] = useState(true);

  const handleClick = () => {
    setSubOpen(!subOpen);
  };

  return <li>{children(handleClick, subOpen)}</li>;
};

export default SidebarLinkGroup;
