import React from "react";
import { getIcon, getAmenityIcon, getHouseRuleIcon } from "./iconUtils";
import "./iconBan.css";

/**
 * IconBan Component - Creates a "banned" version of an icon with a diagonal line overlay
 * Useful for indicating prohibited items when FontAwesome doesn't have built-in ban icons
 *
 * @param {string} icon - The icon name/key to ban
 * @param {function} importFunction - The function to get the icon class (e.g., getIcon, getAmenityIcon)
 * @param {string} className - Additional CSS classes for the container
 * @param {object} style - Additional inline styles
 */
const IconBan = ({ icon, importFunction = getIcon, className = "", style = {} }) => {
    // Get the icon class using the provided function
    const iconClass = importFunction(icon);

    // If no icon class found, return null or show a default
    if (!iconClass) {
        return null;
    }

    return (
        <div className={`icon-ban ${className}`} style={style}>
            <i className={iconClass}></i>
        </div>
    );
};

export default IconBan;