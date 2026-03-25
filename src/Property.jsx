import React from "react";
import { useParams } from "react-router-dom";
import { useProperties } from "./contexts/PropertiesContext";
import priceTag from "./icons/icons8-price-tag-48.png";
import "./property.css";
import PriceTag from "./priceTag";
const Property = () => {
  const { id } = useParams();
  const { properties, isLoading, error, refetch, resetProperties } = useProperties();

  const property = (properties || []).find((p) => p.id === Number(id)) || null;

  const mainImage = property?.mainImage || property?.photo || property?.images?.[0] || "";
  const featuredImages = property?.images?.filter((img) => img && img !== mainImage).slice(0, 4) || [];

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
    return (
      <main className="propery__container">
        <PriceTag />

        <div className="property__header">
          <h1>{property.title || property.propertyName}</h1>
          <p>
            {property.location?.neighborhood || property.location?.street} {property.location?.city}
            {property.location?.state && `, ${property.location.state}`}
          </p>
          <div className="property__actions">
            <button type="button" onClick={() => refetch()}>
              Refresh data
            </button>
            <button type="button" onClick={() => resetProperties()}>
              Reset stored data
            </button>
          </div>
        </div>

        <div className="property__showcase">
          <div className="property__main-image">
            <img src={mainImage} alt={property.title || "Property image"} />
          </div>
          <div className="property__featured-images">
            {featuredImages.map((src, idx) => (
              <div key={idx} className="property__featured-image">
                <img src={src} alt={`${property.title} view ${idx + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="property__description-wrapper">
          <div className="property__host-information">
            <div className="proprty__information-board">
              <h3>{property.title || property.propertyName}</h3>
              <p>
                {property.guests} guests · {property.bedrooms} beds · {property.bathrooms} baths
              </p>
              {property.description && <p>{property.description}</p>}
            </div>

            {property.host?.name && (
              <>
                <div className="line__break" />
                <div className="property__host-image">
                  {property.host.profilePicture && (
                    <img src={property.host.profilePicture} alt={property.host.name} />
                  )}
                  <div className="property_host_details">
                    <h3>{property.host.name}</h3>
                    {property.host.bio && <p>{property.host.bio}</p>}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="property__description">
            {property.amenities && (
              <div className="property__amenities">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="property_amenity">
                    {amenity.icon ? (
                      <p>
                        <span>
                          <img src={amenity.icon} alt={amenity.name} />
                        </span>
                        {amenity.name}
                      </p>
                    ) : (
                      <p>{amenity.name}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="property__price">
            <div className="property__price-card">
              <div className="property__price-card-info_board">
                <img src={priceTag} alt="property price includes all fees" />
                <p>Property Price Includes All Fees</p>
              </div>
              <div className="product__price-card--body">
                <div className="property__price-card-header">
                  <h2>${property.pricePerNight || property.pricePerPerson} per night</h2>
                </div>
                <div className="property__check-availability">
                  <div className="availability__dates">
                    <div className="check__in">check in: {property.availability?.checkIn}</div>
                    <div className="check__out">check out: {property.availability?.checkOut}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  };

  export default Property;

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
