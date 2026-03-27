import React, { useState, useMemo } from "react";
import { DatePicker } from "./utils/DatePicker";
import { useProperties } from "./contexts/PropertiesContext";
import globeIcon from "./icons/icons8-globe.gif";
import "./header.css";

const NavigationMenu = ({ navItems, state: { active, setActive } }) => {
  return (
    <nav className="navigation__container">
      {navItems.map((navItem) => (
        <React.Fragment key={navItem.id}>
          {navItem.icon && (
            <img
              src={navItem.icon}
              alt={`${navItem.label} icon`}
              className="nav__icon"
            />
          )}
          <button
            className={active === navItem.label ? "active" : ""}
            onClick={() => setActive(navItem.label)}
          >
            {navItem.label}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
};

export const MenuItemsOverlay = ({ overlayItems, OverlayComponent, onSelect }) => {
  return (
    <div className="menu-overlay" onClick={(e) => e.stopPropagation()}>
      {OverlayComponent ? (
        <OverlayComponent />
      ) : (
        overlayItems?.map((option) => (
          <div
            key={option.id}
            className="overlay__item"
            role="button"
            tabIndex={0}
            onClick={() => onSelect?.(option)}
          >
            {option.icon && <img src={option.icon} alt="icon" className="overlay__item-icon" />}
            <p>{option.label}</p>
          </div>
        ))
      )}
    </div>
  );
};

export const HeaderSearchComponent = ({ navItems, active }) => {
  const { properties, setSearchQuery } = useProperties();
  const [openOverlay, setOpenOverlay] = useState(null);
  const [locationQuery, setLocationQuery] = useState("");

  const submitSearch = (query) => {
    setSearchQuery(String(query || "").trim());
  };

  const currentNavItem = navItems.find((item) => item.label === active);
  const locationFilter = currentNavItem?.filters?.find(
    (filter) => filter.type === "location"
  );
  const locationOptions = locationFilter?.options ?? [];

  const propertyOptions = useMemo(() => {
    if (!properties || !properties.length) return [];
    return properties.map((p) => {
      const title = p.title || p.propertyName || `Property ${p.id}`;
      const price = p.pricePerNight || p.pricePerPerson || 0;
      const bedrooms = p.bedrooms != null ? `${p.bedrooms} bedroom${p.bedrooms === 1 ? "" : "s"}` : "";
      const priceLabel = `$${price} / night`;

      const parts = [title, priceLabel, bedrooms].filter(Boolean);
      return {
        id: p.id,
        label: parts.join(" • "),
        icon: p.mainImage || p.photo || globeIcon,
      };
    });
  }, [properties]);

  const searchCandidates = propertyOptions.length ? propertyOptions : locationOptions;
  const filteredLocations = searchCandidates.filter((location) =>
    !locationQuery ||
    location.label.toLowerCase().includes(locationQuery.toLowerCase())
  );

  return (
    <div className="header__search_component">
      {currentNavItem?.filters.map((filter) => {
        switch (filter.type) {
          case "location":
            return (
              <div
                key={filter.id}
                className="search__location header__search-box"
                onClick={() =>
                  setOpenOverlay(
                    openOverlay === "location" ? null : "location"
                  )
                }
              >
                <label htmlFor="location">Where</label>
                <input
                  id="location"
                  type="search"
                  value={locationQuery}
                  onChange={(e) => {
                    const next = e.target.value;
                    setLocationQuery(next);
                    if (next === "") {
                      submitSearch("");
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      submitSearch(locationQuery);
                      setOpenOverlay(null);
                    }
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenOverlay("location");
                  }}
                  placeholder={filter.label}
                />

                {openOverlay === "location" && (
                  <div className="datepicker__overlay">
                    <MenuItemsOverlay
                      overlayItems={filteredLocations}
                      onSelect={(option) => {
                        const selected = option.label;
                        setLocationQuery(selected);
                        setOpenOverlay(null);
                        submitSearch(selected);
                      }}
                    />
                  </div>
                )}
              </div>
            );
            case "date":
            return (
              <div
                key={filter.id}
                className="search__date header__search-box"
                onClick={() =>
                  setOpenOverlay(
                    openOverlay === "date" ? null : "date"
                  )
                }
              >
                <p>{filter.label}</p>

                {openOverlay === "date" && (
                  <div className="datepicker__overlay">
                    <MenuItemsOverlay OverlayComponent={DatePicker} />
                  </div>
                )}
              </div>
            );

          case "guests":
            return (
              <div
                key={filter.id}
                className="search__guests header__search-box"
                onClick={() =>
                  setOpenOverlay(
                    openOverlay === "guests" ? null : "guests"
                  )
                }
              >
                <label>{filter.label}</label>

                {openOverlay === "guests" && (
                  <div className="datepicker__overlay">
                    <MenuItemsOverlay overlayItems={filter.options} />
                  </div>
                )}
              </div>
            );

          default:
            return null;
            }
      })}
    </div>
  );
};

export default NavigationMenu;