import React, { useState } from "react";
import SearchIcon from "./icons/icons8-search-30.png";
import { Listing } from "./Listing";
import "./listings.css";
import { useQuery } from "@tanstack/react-query";
import { useFetch } from "./utils/useFetch";

const Listings = () => {
    const [search, setSearch] = useState("");

    // Fetch all properties using useQuery with our custom useFetch function
    // This provides caching, background refetching, and error handling
    const { data: properties, isLoading, error } = useQuery({
        queryKey: ['properties'], // Unique key for caching
        queryFn: () => useFetch('mock-properties'), // Call our fetch function
        staleTime: 5 * 60 * 1000, // Data stays fresh for 5 minutes
        cacheTime: 10 * 60 * 1000, // Cache for 10 minutes
        onSuccess: (data) => {
            console.log('Successfully fetched properties:', data);
        },
        onError: (error) => {
            console.error('Error fetching properties:', error);
        }
    });

    // Handle search input change
    const handleSearchChange = (e) => {
        setSearch(e.target.value);
    };

    // Filter properties based on search term
    const filteredListings = properties?.filter((listing) => {
        if (!search) return true;
        return (
            listing.title?.toLowerCase().includes(search.toLowerCase()) ||
            listing.location?.city?.toLowerCase().includes(search.toLowerCase()) ||
            listing.location?.state?.toLowerCase().includes(search.toLowerCase()) ||
            listing.description?.toLowerCase().includes(search.toLowerCase())
        );
    }) || [];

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
            <div className="listing__container">
                {filteredListings && filteredListings.map((listing) => {
                    console.log('Rendering listing:', listing);
                    return (
                        <Listing key={listing.id} listing={listing} />
                    );
                })}
            </div>
        </>
    );
};

export default Listings;