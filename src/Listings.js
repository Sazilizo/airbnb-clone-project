import React, {useEffect, useState} from "react";
import apartment1 from "./assets/apartment_1.webp";
import apartment2 from "./assets/apartment_4.avif";
import apartment3 from './assets/apartment_9.avif';
import searchIcon from "./icons/search-icon.png";
import SearchIcon from "./icons/icons8-search-30.png";
import wifiIcon from "./icons/icons8-wifi-50.png";
import parkingIcon from "./icons/icons8-parking-space-24.png";
import swimmingPoolIcon from "./icons/icons8-swimming-pool-30.png";
import { Listing } from "./Listing";
import "./listings.css";
import { Link, Outlet } from "react-router-dom";


export const listings=[
        {
            id:1,
            propertyName:"Property 1",
            maxGuests: 4,
            rooms:2,
            location:{
                street: "32 Tambo Street",
                suburb: "Luyolo Ville",
                city: "Cape Town",
                Province:" Western Cape",
            },
            pricePerPerson: 2300,
            amenities:[
                {
                    label:"wifi",
                    icon:wifiIcon
                },
                {
                    label:"parking",
                    icon: parkingIcon
                },
            ],
            areaDescription:"Area description including the view",
            photo:apartment1,
            isGuestFavourite: true,
        },
        {
            id:2,
            propertyName:"Property 2",
            maxGuests: 4,
            rooms:2,
            location:{
                street: "32 FortKnoxx Road",
                suburb: "Fortknoxx",
                city: "Port Elizabeth",
                Province:" Eastern Cape",
            },
            pricePerPerson: 2300,
            amenities:[
                {
                    label:"wifi",
                    icon:wifiIcon
                },
                {
                    label:"parking",
                    icon: parkingIcon
                },
                {
                    label:"swimming pool",
                    icon:swimmingPoolIcon,
                }
            ],
            areaDescription:"Area description including the view",
            photo:apartment3,
            isGuestFavourite: false,
            ratings: 4.6,
        },
        {
            id:3,
            propertyName:"Home ",
            maxGuests: 5,
            rooms:3,
            location:{
                street: "38A Villa Street",
                suburb: "Almond Road, Camps Bay",
                city: "Cape Town",
                Province:" Western Cape",
            },
            pricePerPerson: 4300,
            amenities:[
                {
                    label:"wifi",
                    icon:wifiIcon
                },
                {
                    label:"parking",
                    icon: parkingIcon
                },
                {
                    label:"swimming pool",
                    icon:swimmingPoolIcon,
                }
            ],
            areaDescription:"Area description including the view",
            photo:apartment2,
            isGuestFavourite: true,
            ratings: 4.6,
        }
];
const Listings =()=>{
    const [search, setSearch] = useState("");

    const filteredSearch = listings && listings.filter((listing)=>{
        if (!search) return listings;
        return listing.propertyName.includes(search) || listing.location.street.includes(search) ||listing.location.city.includes(search)||  listing.location.rooms === Number(search);
    })

    const handleSearchChange=(e)=>{
        setSearch(e.target.value);
    }
    return(
        <>
        <div className="propery__filters">
            <div className="property__search">
                <button className="property__search-icon">
                    <img src={SearchIcon} alt="page search icon"></img>
                </button>
                <input className="property__search-input" type="search" onChange={handleSearchChange} value={search}></input>
            </div>
            <div className="property__search-filtersList">
                <select>
                    <option name="property__name">property name</option>
                    <option name="rooms">rooms</option>
                    <option></option>
                </select>
            </div>
        </div>
            <div className="listing__container">
                {filteredSearch && filteredSearch.map(listing=>{
                    console.log(listing)
                    return(
                        <Listing  listing={listing && listing} />
                    )
                })}
            </div>

        </>
    )
}



export default Listings;