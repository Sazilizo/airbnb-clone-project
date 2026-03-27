import React, { useMemo } from "react";
import SearchIcon from "./icons/icons8-search-30.png";
import { Listing } from "./Listing";
import "./listings.css";
import { useProperties } from "./contexts/PropertiesContext";

const Listings = () => {
  const { properties, isLoading, error, refetch, searchQuery } = useProperties();

  const filteredListings = useMemo(() => {
    if (!properties) return [];
    const query = String(searchQuery || "").trim().toLowerCase();
    if (!query) return properties;

    return properties.filter((listing) => {
      const title = listing.title || listing.propertyName || "";
      const locationText = [
        listing.location?.street,
        listing.location?.neighborhood,
        listing.location?.city,
        listing.location?.state,
        listing.location?.country,
      ]
        .filter(Boolean)
        .join(" ");

      const rooms = [
        listing.bedrooms,
        listing.bathrooms,
        listing.beds,
        listing.guests,
      ]
        .filter(Boolean)
        .map(String)
        .join(" ");

      const searchable = [
        title,
        listing.propertyType,
        locationText,
        listing.description,
        rooms,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [properties, searchQuery]);

    // Show loading state
    if (isLoading) {
        return <div className="loading">Loading properties...</div>;
    }

    // Show error state
    if (error) {
        return <div className="error">Error loading properties: {error.message}</div>;
    }


    return (
        <>
            <div className="listing__search">
                <img src={SearchIcon} alt="search icon" />
                <input
                    value={searchQuery || ""}
                    readOnly
                    placeholder="Search applied from header"
                />
                <button type="button" className="refresh__btn" onClick={() => refetch()}>
                    Refresh
                </button>
            </div>
            <div className="listing__container">
                {filteredListings.map((listing) => (
                    <Listing key={listing.id} listing={listing} />
                ))}
            </div>
        </>
    );
};

export default Listings;