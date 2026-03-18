import React, { useEffect, useState } from "react";
import { DatePicker} from "./utils/DatePicker"
import "./header.css"

const NavigationMenu=({navItems, state:{active, setActive}})=>{
    useEffect(()=>{
        console.log(active);
    },[active])
    return(
        <nav className="navigation__container">

                {
                    navItems && navItems.map((navItem)=>{
                        console.log("Rendering NavItem:", navItem)
                        return(
                            <>
                                <button
                                    onClick={()=>setActive(navItem.label)}
                                >
                                    {navItem.icon && <img src={navItem.icon} alt={`${navItem.label} icon`} className="nav__icon"/>}
                                    {navItem.label}
                                </button>
                            </>
                        )
                    })
                }        

        </nav>
    ) 
}

export const HeaderSearchComponent=({navItems, active})=>{
    const [openOverlay, setOpenOverlay] = useState(false);
    const currentNavItem = navItems && active && navItems.find(navItem => navItem.label === active && active);

    useEffect(()=>{
        console.log("Current Active NavItem:", currentNavItem, active)
    },[currentNavItem,active])
    return(
        <div className="header__search_component">
            {
                currentNavItem &&
                <>
                    <div className="search__location header__search-box">
                        <label for="searchLocation">Where</label>
                        <input type="search" placeholder={currentNavItem.filters[0].label}></input>
                    </div>
                </>
            }
            {
                currentNavItem &&
                <>
                    <div className="search__date header__search-box" onClick={()=>setOpenOverlay(!openOverlay)}>
                        <p>{currentNavItem.filters[1].label}</p>
                        <label for="searchLocation">{currentNavItem.filters[1].label}</label>
                        {
                            openOverlay && 
                            <div className="datepicker__overlay">
                                <DatePicker/>
                            </div>
                        }
                    </div>
                </>
            }
            {
                currentNavItem &&
                <>
                    <div className="search__guests header__search-box">
                        <label for="searchLocation">{currentNavItem.filters[2].label}</label>
                        <span></span>
                    </div>
                </>
            }
        </div>
    )
}
export const MenuItemsOverlay=({overlayItems:navItems})=>{
 return(
    <div className="menu-overlay">

    </div>
 )
}

const SearchBar=()=>{
    return(
        <div className="search__bar">
            <div className="search-box">  
            </div>
            <input type="search" placeholder="Search destinations"></input>
        </div>
    )
}
export default NavigationMenu;