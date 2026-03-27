import React from "react";
import heartIcon from "./icons/icons8-heart-50.png";
import ratingStarIcon from "./icons/icons8-star-24.png";
import { Link } from "react-router-dom";
export const Listing = (props) => {
    // Handle both old and new data structures
    const listing = props.listing;
    const propertyName = listing.title || listing.propertyName;
    const pricePerNight = listing.pricePerNight || listing.pricePerPerson;
    const pricePerPerson = listing.pricePerPerson || listing.pricePerNight;
    const location = listing.location;
    const street = location?.street || location?.neighborhood || '';
    const city = location?.city || '';
    const photo = listing.mainImage || listing.photo || listing.images?.[0] || '';
    const ratings = listing.ratings || listing.rating || null;
    const isGuestFavourite = listing.isGuestFavourite || listing.isFavorite || false;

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