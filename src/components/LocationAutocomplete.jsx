// components/LocationAutocomplete.jsx (UPDATED)
import { useState, useEffect, useRef } from "react";
import { searchPlaces } from "../utils/geocodeAutocomplete";
import "../styles/LocationAutocomplete.css";

export default function LocationAutocomplete({ 
  onSelect, 
  placeholder,
  onMapOpen 
}) {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Fetch suggestions on input change (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (input.trim().length >= 2) {
        fetchSuggestions(input);
      } else {
        setSuggestions([]);
        setShowDropdown(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [input]);

  const fetchSuggestions = async (query) => {
    setLoading(true);
    try {
      const results = await searchPlaces(query);
      setSuggestions(results);
      setShowDropdown(results.length > 0);
      setSelectedIndex(-1);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (suggestion) => {
    setInput(suggestion.label);
    onSelect({
      name: suggestion.name,
      label: suggestion.label,
      lat: suggestion.lat,
      lng: suggestion.lng,
    });
    setShowDropdown(false);
    setSuggestions([]);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!showDropdown) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSelect(suggestions[selectedIndex]);
        }
        break;
      case "Escape":
        setShowDropdown(false);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="location-autocomplete" ref={dropdownRef}>
      <div className="location-input-wrapper">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => input.trim().length >= 2 && setShowDropdown(true)}
          placeholder={placeholder || "Enter location..."}
          className="location-input"
          autoComplete="off"
        />
        
        {onMapOpen && (
          <button 
            type="button"
            className="map-pin-btn"
            onClick={() => onMapOpen(input)}
            title="Place pin on map"
          >
            📍
          </button>
        )}
      </div>

      {loading && <div className="loading-indicator">Searching...</div>}

      {showDropdown && suggestions.length > 0 && (
        <div className="suggestions-dropdown">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className={`suggestion-item ${
                index === selectedIndex ? "selected" : ""
              }`}
              onClick={() => handleSelect(suggestion)}
            >
              <div className="suggestion-name">{suggestion.name}</div>
              <div className="suggestion-details">{suggestion.label}</div>
            </div>
          ))}
        </div>
      )}

      {showDropdown && suggestions.length === 0 && !loading && (
        <div className="no-results">No places found</div>
      )}
    </div>
  );
}