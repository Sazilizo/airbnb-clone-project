import { Outlet, useParams } from "react-router-dom";
import React, {useEffect,useState} from "react";
import priceTag from "./icons/icons8-price-tag-48.png";
import closeBtnIcon from "./icons/icons8-close-50.png"
import "./property.css"
import { useWindowScrollY } from "./useWindowSrollY";
import NavigationMenu from "./NavMenu";
import { useQuery } from "@tanstack/react-query";
import { useFetch } from "./utils/useFetch";
import PriceTag from "./priceTag";
const Property=()=>{
    const {id} = useParams();
    const scrollY = useWindowScrollY();
    const [showOveralay, setShowOverlayer] = useState(false);

    // Fetch the specific property by ID
    const { data: property, isLoading, error } = useQuery({
        queryKey: ['property', id], // Include id in query key for caching
        queryFn: () => useFetch(`mock-properties/${id}`),
        enabled: !!id, // Only run query if id exists
        staleTime: 5 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
        // onSuccess: (data) => {
        //     console.log('Fetched property:', data);
        // },
        onError: (error) => {
            console.error('Error fetching property:', error);
        }
    });

    useEffect(()=>{
        console.log(property)
    }, [property]);

    // Show loading state
    if (isLoading) {
        return <div className="loading">Loading property...</div>;
    }

    // Show error state
    if (error) {
        return <div className="error">Error loading property: {error.message}</div>;
    }

    // Show not found state
    if (!property) {
        return <p>Property not available.</p>;
    }
    return(
        <>
        <PriceTag/>
            {/* <main className="propery__container">
                <div className="property__header">
                    <h1>{property.propertyName} in  {property.location.street}</h1>
                </div>
                <div className="property__body">
                    <div className="property__showcase">
                        <div className="property__main-image">
                            <img src={property.photo} alt={property.propertyName}></img>
                        </div>
                        <div className="property__featured-images">
                                <div className="property__featured-image">
                                    <img src={property.photo} alt={property.propertyName}/>
                                </div>
                                <div className="property__featured-image">
                                    <img src={property.photo} alt={property.propertyName}/>
                                </div>
                                <div className="property__featured-image">
                                    <img src={property.photo} alt={property.propertyName}/>
                                </div>
                                <div className="property__featured-image">
                                    <img src={property.photo} alt={property.propertyName}/>
                                </div>
                        </div>
                    </div>
                </div>
                <div className="property__description-wrapper">
                    <div className="property__host-information">
                        <div className="proprty__information-board">
                            <h3>{property.propertyName}</h3>
                            <p>{property.maxGuests} guests. {property.rooms} rooms. {property.ratings &&   <span>*  {property.ratings}</span>}</p>
                            {property?.reviews && <span>{property.reviews}</span>}
                        </div>
                        <div className="line__break"></div>
                        {
                        property.host?.name && 
                            <div className="property__host-image">
                                <img src={property.host.photo} alt="property host photo"/>
                                <div className="property_host_details">
                                    <h3>{property?.host.name}</h3>
                                </div>
                            </div>
                        }
                        {property.host?.name && <div className="line__break"></div>}
                        <div className="property__highlights">
        
                        </div>
                        <PropertyAreaDescription setShowOverlayer={setShowOverlayer} showOveralay={showOveralay} AboutPropertyOverlay={AboutPropertyOverlay}/>
                    </div>
                    <div className="property__description">
                        <Amenities property={property} />
                    </div>
                    <PropertyCheckInOut property={property}/>
                </div>
            </main> */}
        </>
    )
}

// const AboutPropertyOverlay=({showOveralay, setShowOverlayer})=>{
//     return(
//         <div className="overlay">
//             <img style={{width: "50px", cursor:"pointer"}} src={closeBtnIcon} alt="close icon" onClick={()=>setShowOverlayer(false)}></img>
//             <h2>About this space</h2>
//             <p>Kick back in a calm, modern, stylish space in Langebaan.</p>
//             <ul>
//                 <li>⚡ Fast WiFi – 100Mbps down / 50Mbps up</li>
//                 <li>📺 Smart TV – Netflix, DSTV & Google TV</li>
//                 <li>🧺 Washing Machine – Ideal for longer stays</li>
//                 <li>❄️ Portable AC – Stay cool on warm days</li>
//             </ul>
//             <h3>The space</h3>
//             <p>
//                 This modern one-bedroom apartment offers everything you need for a comfortable stay near Club Mykonos. The bedroom features a cozy double bed with fresh linens, while the bathroom includes a walk-in shower and essential amenities. The open-plan living area has a comfortable sofa, a 55-inch Smart TV with DStv and Netflix, and a dining table, seamlessly flowing into a fully equipped kitchen with a stove, fridge, microwave, air fryer, kettle, and an in-unit washing machine for added convenience. For extra comfort, the apartment includes a portable air-conditioning unit to keep you cool during warm summer days. Large windows fill the space with natural light, and the apartment is styled with clean finishes for a relaxing coastal stay. High-speed WiFi is provided, with 100 Mbps upload and 50 Mbps download speeds for seamless connectivity.
//             </p>
//             <h3>Other things to note</h3>
//             <p>
//                 Guests will have access to a dedicated parking spot in the secure basement, with direct elevator access to the apartment. The complex is gated, ensuring your car stays safe throughout your stay.
//             </p>
//         </div>
//     )
// }

// export const Amenities =({property})=>{
//     return(
//         <>
//         {
//             property.amenities && 
//                 <div className="property__amenities">
//                     {property.amenities.map(amenity=>{
//                         return(
//                             <div className="property_amenity">
//                                 {amenity.icon && <p><span><img src={amenity.icon} alt={amenity.label}/></span>{amenity.label}</p>}
//                             </div>
//                         )
//                     })}
//                 </div>
//             }
//         </>
//     )
// }

// export const PropertyAreaDescription=({setShowOverlayer, showOveralay, AboutPropertyOverlay})=>{
//     return (
//         <div className="property__area-description">
//             <p>Kick back in a calm, modern, stylish space in Langebaan.</p>
//             <p>What You’ll Enjoy:</p>
//             <ul>
//                 <li>⚡ Fast WiFi – 100Mbps down / 50Mbps up</li>
//                 <li>📺 Smart TV – Netflix, DSTV & Google TV</li>
//                 <li>🧺 Washing Machine – Ideal for longer stays</li>
//                 <li>❄️ Portable AC – Stay cool on warm days</li>
//             </ul>
//             <button onClick={()=>setShowOverlayer(!showOveralay)} className="secondary__btn overlay-btn">Show more</button>
//             {showOveralay && <AboutPropertyOverlay showOveralay={showOveralay} setShowOverlayer={setShowOverlayer}/>}
//         </div>
//     )
// }
// export const PropertyCheckInOut=({property})=>{
//     return(
//         <div className="property__price">
//             <div className="property__price-card">
//                 <div className="property__price-card-info_board">
//                     <img src={priceTag} alt="property price includes all fees"/>
//                     <p>Property Price Include All Fees</p>
//                 </div>
//                 <div className="product__price-card--body">
//                     <div className="property__price-card-header">
//                         <h2>R{property.pricePerPerson} for 2 nights.</h2>
//                     </div>
//                     <div className="property__check-availability">
//                         <div className="availability__dates">
//                             <div className="check__in">check in</div>
//                             <div className="check__out"> check out</div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }
export default Property;