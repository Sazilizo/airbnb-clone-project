import React, { useEffect } from "react";
import "./header.css"

const NavigationMenu=({navItems, state:{active, setActive}})=>{
    useEffect(()=>{
        console.log(active);
    },[active])
    return(
        <nav className="navigation__container">

                {
                    navItems && navItems.map((navItem)=>{
                        return(
                            <button
                                onClick={()=>setActive(navItem.label)}
                            >
                                {navItem.label}
                            </button>
                        )
                    })
                }        

        </nav>
    )
}

export const HeaderSearchComponent=({navItems, active})=>{
    const currentNavItem = navItems && active && navItems.find(navItem => navItem.label === active && active);

    useEffect(()=>{
        console.log("Current Active NavItem:", currentNavItem, active)
    },[currentNavItem,active])
    return(
        <div className="header__search_component">
            {
                currentNavItem &&
                <>
                    <div className="search__location">
                        <label for="searchLocation">{currentNavItem.filters[0].label}</label>
                        <input type="search"></input>
                    </div>
                </>
            }
            {
                currentNavItem &&
                <>
                    <div className="search__location">
                        <label for="searchLocation">{currentNavItem.filters[1].label}</label>
                        <input type="search"></input>
                    </div>
                </>
            }
            {
                currentNavItem &&
                <>
                    <div className="search__location">
                        <label for="searchLocation">{currentNavItem.filters[2].label}</label>
                        <input type="search"></input>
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
export default NavigationMenu;