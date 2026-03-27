import React, { useState, useEffect } from "react";
import "./header.css";
import NavigationMenu, { HeaderSearchComponent } from "./NavMenu";
import { useWindowScrollY } from "./useWindowSrollY";

import houseIcon from "./icons/house_icon.png";
import balloonIcon from "./icons/balloon_icon.png";
import bellIcon from "./icons/bell_icon.png";
import globeIcon from "./icons/icons8-globe.gif";
import { getIcon } from "./utils/iconUtils";

const locationOptions = [
  { id: 0, label: "New York, NY", icon: globeIcon },
  { id: 1, label: "Los Angeles, CA", icon: globeIcon },
  { id: 2, label: "Miami, FL", icon: globeIcon },
  { id: 3, label: "Asheville, NC", icon: globeIcon },
  { id: 4, label: "San Francisco, CA", icon: globeIcon },
  { id: 5, label: "Austin, TX", icon: globeIcon }
];

const navItems = [
  {
    id: 0,
    icon: houseIcon,
    label: "Home",
    filters: [
      { id: 0, type: "location", label: "Search destinations", options: locationOptions },
      { id: 1, type: "date", label: "Add dates" },
      {
        id: 2,
        type: "guests",
        label: "Add guests",
        options: [
          { id: 0, label: "Adults", max: 2 },
          { id: 1, label: "Children", max: 3 },
          { id: 2, label: "Infants", max: 1 },
          { id: 3, label: "Pets", max: 2 }
        ]
      }
    ]
  },
  {
    id: 1,
    icon: balloonIcon,
    label: "Experiences",
    filters: [
      { id: 0, type: "location", label: "Search by city or landmarks", options: locationOptions },
      { id: 1, type: "date", label: "Add dates" },
      {
        id: 2,
        type: "guests",
        label: "Add guests",
        options: [
          { id: 0, label: "Adults", max: 2 },
          { id: 1, label: "Children", max: 3 },
          { id: 2, label: "Infants", max: 1 },
          { id: 3, label: "Pets", max: 2 }
        ]
      }
    ]
  },
  {
    id: 2,
    icon: bellIcon,
    label: "Services",
    filters: [
      { id: 0, type: "location", label: "Search services", options: locationOptions },
      { id: 1, type: "date", label: "Add dates" },
      {
        id: 2,
        type: "guests",
        label: "Select service",
        options: [
          { id: 0, label: "Photography" },
          { id: 1, label: "Chefs" },
          { id: 2, label: "Massage" },
          { id: 3, label: "Prepared Meals" }
        ]
      }
    ]
  }
];

const Header = () => {
  const scrollY = useWindowScrollY();
  const [active, setActive] = useState("Home");

  useEffect(() => {
    console.log("ScrollY:", scrollY);
  }, [scrollY]);

  return (
    <div className="header__container">
      <div className="header__nav">
        <div className="logo">airbnb</div>

        <NavigationMenu
          navItems={navItems}
          state={{ active, setActive }}
        />

        <div className="logging__container">
          <button className="host__btn">Become a host</button>
          <i className={`${getIcon("globe") } rounded__btn`}></i>
          <i className={`${getIcon("menu")}`}></i>
        </div>
      </div>

      <HeaderSearchComponent navItems={navItems} active={active} />
    </div>
  );
};

export default Header;