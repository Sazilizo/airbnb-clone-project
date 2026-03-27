import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useProperties } from "./contexts/PropertiesContext";
import priceTag from "./icons/icons8-price-tag-48.png";
import "./property.css";
import PriceTag from "./priceTag";
import { getAmenityIcon, getHouseRuleIcon, getIcon } from "./utils/iconUtils";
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
              <AmenitiesBlock
                amenities={property.amenities}
                getAmenityIcon={getAmenityIcon}
                getIcon={getIcon}
              />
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

// Small component to render amenities with a show-more overlay
function AmenitiesBlock({ amenities = [], getAmenityIcon, getIcon }) {
  const [open, setOpen] = useState(false);
  const visibleCount = 5;
  const visible = amenities.slice(0, visibleCount);

  const AmenityItem = ({ amenity, idx }) => (
    <div key={idx} className="property_amenity">
      {amenity.icon ? (
        <p>
          <span>
            <i className={`${getAmenityIcon(amenity.name) || getIcon(amenity.name)}`}></i>
          </span>
          {amenity.name}
        </p>
      ) : (
        <p>{amenity.name}</p>
      )}
    </div>
  );

  return (
    <div className="property__amenities">
      <div className="amenities-list">
        {visible.map((a, i) => (
          <AmenityItem amenity={a} idx={i} key={i} />
        ))}
      </div>

      {amenities.length > visibleCount && (
        <div className="amenities-actions">
          <button type="button" onClick={() => setOpen(true)} className="show-more">Show all amenities</button>
        </div>
      )}

      {open && (
        <div
          className="amenities-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1200
          }}
        >
          <div
            className="amenities-overlay__content"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#fff',
              padding: 20,
              borderRadius: 8,
              maxHeight: '80vh',
              overflowY: 'auto',
              width: '90%',
              maxWidth: 720
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>All amenities</h3>
              <button type="button" onClick={() => setOpen(false)} className="overlay-close">Close</button>
            </div>

            <div className="amenities-grid" style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 8 }}>
              {amenities.map((a, i) => (
                <div key={i} style={{ padding: 8, borderRadius: 4, background: '#f7f7f7' }}>
                  <AmenityItem amenity={a} idx={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Property;
