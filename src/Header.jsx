import React, {useEffect, useState} from "react";
import { Link } from "react-router-dom";
import Logo from "./icons/icons8-airbnb-48.png";
import Lang from "./icons/icons8-globe.gif"
import "./header.css";
import { useWindowScrollY } from "./useWindowSrollY";
import NavigationMenu, { HeaderSearchComponent } from "./NavMenu";
import { getIcon, getHouseRuleIcon,getAmenityIcon } from "./utils/iconUtils";
import IconBan from "./utils/IconBan";
import houseIcon from "./icons/house icon.jpg";
import balloonIcon from "./icons/balloon icon.jpg";
import bellIcon from "./icons/bell icon.jpg";


const navItems =[
    {
        id:0,
        icon:houseIcon,
        label:"Home",
        filters:[
            {
                id:0,
                label:"Search destinations"
            },
            {
                id:1,
                label: "Add dates",
            },
            {
                id:2,
                label:"Add guests",
                options:[
                    {
                        id:0,
                        label:"Adults",
                        max: 2,
                        ageRange: [13,100]
                    },
                    {
                        id:1,
                        label:"Children",
                        max: 3,
                        ageRange: [2,12]
                    },
                    {
                        id:2,
                        label:"Infants",
                        max: 1,
                        ageRange: [0-2],
                    },
                    {
                        id:3,
                        label:"Pets",
                        max: 2,

                    }
                ]
            }
        ]
    },
    {
        id: 1,
        icon:balloonIcon,
        label:"Experiences",
        filters:[
            {
                id:0,
                label:"Search by city or landmarks"
            },
            {
                id:1,
                label: "Add dates",
            },
            {
                id:2,
                label:"Add guests",
                options:[
                    {
                        id:0,
                        label:"Adults",
                        max: 2,
                        ageRange: [13,100]
                    },
                    {
                        id:1,
                        label:"Children",
                        max: 3,
                        ageRange: [2,12]
                    },
                    {
                        id:2,
                        label:"Infants",
                        max: 1,
                        ageRange: [0-2],
                    },
                    {
                        id:3,
                        label:"Pets",
                        max: 2,

                    }
                ]
            }
        ]
    },
    {
        id:2,
        icon:bellIcon,
        label:"Services",
        filters:[
            {
                id:0,
                label:"Search destinations"
            },
            {
                id:1,
                label: "Add dates",
            },
            {
                id:2,
                label:"Add guests",
                options:[
                    {
                        id:0,
                        icon:"",
                        label:"Photography",
                    },
                    {
                        id:1,
                        icon:"",
                        label:"Chefs",
                    },
                    {
                        id:2,
                        icon:"",
                        label:"Massage",
                    },
                    {
                        id:3,
                        icon:"",
                        label:"Prepared Meals",

                    }
                ]
            }
        ]

    }
]
const Header =()=>{
    const scrollY = useWindowScrollY();
    const [navStyle, setNavStyle]=useState([]);
    const [active, setActive] = useState("Home");

    return(
        <div className="header__container">
            <div className="header__nav">
                <div className="logo">
                    <i className={`${getIcon('logo')}`}/>
                    <p className="logo__highlight highlight">airbnb</p>
                </div>
                <NavigationMenu navItems={navItems} state={{active,setActive}}/>
                <div className="logging__container">
                    <button type="submit" className="host__btn">Become a host</button>
                    <div className="rounded__icons">
                        <i className={`${getIcon('globe')}`}></i>
                    </div>
                    <div className="rounded__icons">
                        <i className={`${getIcon("menu")}`}></i>
                    </div>
                </div>
            </div>
            <HeaderSearchComponent navItems={navItems} active={active && active}/>
        </div>
    )
}


export default Header;