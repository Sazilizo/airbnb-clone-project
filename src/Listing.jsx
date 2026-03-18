import React, {useState, useEffect} from "react";
import { HeartIcon } from "./heartIcon";
import heartIcon from "./icons/icons8-heart-50.png";
import ratingStarIcon from "./icons/icons8-star-24.png";
import { Link, Outlet } from "react-router-dom";
import { useWindowScrollY } from "./useWindowSrollY";
export const Listing =(props)=>{
    const scrollY = useWindowScrollY();
    const [isFavourite, setIsFavourite] = useState(false)

    // Handle both old and new data structures
    const listing = props.listing;
    const propertyName = listing.title || listing.propertyName;
    const pricePerNight = listing.pricePerNight || listing.pricePerPerson;
    const pricePerPerson = listing.pricePerPerson || listing.pricePerNight;
    const location = listing.location;
    const street = location?.street || location?.neighborhood || '';
    const city = location?.city || '';
    const province = location?.province || location?.state || '';
    const suburb = location?.suburb || '';
    const photo = listing.photo || listing.images?.[0] || '';
    const ratings = listing.ratings || listing.rating || null;
    const isGuestFavourite = listing.isGuestFavourite || listing.isFavorite || false;

    useEffect(()=>{
        console.log("ScrollY:", scrollY)
    },[scrollY])

    return (
            <div className="listing__card">

                <Link to={`properties/listings/${listing.id}`}>
                    <div className="listing__card-image">
                        <div className="listing__card-imageOverlay"></div>
                        <img src={photo} alt={propertyName}/>
                        {/* {isGuestFavourite && <button className="favourite__btn" onClick={()=>setIsFavourite(!isFavourite)}>{isFavourite? "❤": "🤍"}</button>} */}
                        {isGuestFavourite && <img className="favourite__btn" src={heartIcon} alt="guest favourite icon"/>}
                    </div>
                </Link>
                <div className="listing__body">
                    <h1>{propertyName} in {street || city}</h1>
                    <p>${pricePerNight || pricePerPerson} per night. {ratings &&   <span><img className="rating__icon" src={ratingStarIcon} alt="ratings"></img> {ratings}</span>}</p>
                </div>
                {/* <Outlet/> */}
            </div>
    )
}