import React, {useEffect, useState} from "react";
import { Link } from "react-router-dom";
import menuIcon from "./icons/menu-icon.png";
import MenuIcon from "./icons/icons8-menu-30.png";
import Logo from "./icons/icons8-airbnb-48.png";
import Lang from "./icons/icons8-globe.gif"
import "./header.css";
import { useWindowScrollY } from "./useWindowSrollY";
import NavigationMenu, { HeaderSearchComponent } from "./NavMenu";

const navItems =[
    {
        id:0,
        icon:"",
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
        icon:"",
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
        icon:"",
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
            <div className="top">
                <div className="logo">
                    <Link to="/">
                        <img src={Logo} alt="airbnb"></img>
                    </Link>
                </div>
                <NavigationMenu navItems={navItems} state={{active,setActive}}/>
                <div className="logging__container">
                    <div className="language__setting">
                        <img src={Lang} />
                    </div>
                    <div className="rounded_btn menu-btn btn">
                        <img src={MenuIcon} alt="menu icon"></img>
                    </div>
                </div>
            </div>
            <h3>Hello world</h3>
            <HeaderSearchComponent navItems={navItems} active={active && active}/>
        </div>
    )
}


export default Header;