import React, {useState, useEffect} from "react";
import { HeartIcon } from "./heartIcon";
import heartIcon from "./icons/icons8-heart-50.png";
import ratingStarIcon from "./icons/icons8-star-24.png";
import { Link, Outlet } from "react-router-dom";
import { useWindowScrollY } from "./useWindowSrollY";
export const Listing =(props)=>{
    const scrollY = useWindowScrollY();
    const [isFavourite, setIsFavourite] = useState(false)
    const {propertyName, pricePerPerson, location:{street, city, province, suburb}, photo, ratings, isGuestFavourite} = props.listing;

    useEffect(()=>{
        console.log("ScrollY:", scrollY)
    },[scrollY])
    return (
            <div className="listing__card">

                <Link to={`properties/listings/${props.listing.id}`}>
                    <div className="listing__card-image">
                        <div className="listing__card-imageOverlay"></div>
                        <img src={photo} alt={propertyName}/>
                        {/* {isGuestFavourite && <button className="favourite__btn" onClick={()=>setIsFavourite(!isFavourite)}>{isFavourite? "❤": "🤍"}</button>} */}
                        {isGuestFavourite && <img className="favourite__btn" src={heartIcon} alt="guest favourite icon"/>}
                    </div>
                </Link>
                <div className="listing__body">
                    <h1>{propertyName} in {street}</h1>
                    <p>R {pricePerPerson} for 2 Nights. {ratings &&   <span><img className="rating__icon" src={ratingStarIcon} alt="ratings"></img> {ratings}</span>}</p>
                </div>
                {/* <Outlet/> */}
            </div>
    )
}