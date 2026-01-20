import React, { useState, useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const { state } = useContext(AppContext);
  const navigate = useNavigate();
  const dropdownRef = useRef();

  useEffect(() => {
    if (!query) return setSuggestions([]);
    const filtered = state.recipes.filter((r) =>
      r.name.toLowerCase().includes(query.toLowerCase())
    );
    setSuggestions(filtered);
  }, [query, state.recipes]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const exactMatch = state.recipes.find(
      (r) => r.name.toLowerCase() === query.toLowerCase()
    );
    if (exactMatch) {
      navigate(`/recipe/${exactMatch.id}`);
    } else {
      alert("Recipe Not Found");
    }
    setQuery("");
    setSuggestions([]);
  };

  const handleSuggestionClick = (id) => {
    navigate(`/recipe/${id}`);
    setQuery("");
    setSuggestions([]);
  };

  return (
    <div style={{ position: "relative" }} ref={dropdownRef}>
      <form onSubmit={handleSearchSubmit} style={{ display: "flex" }}>
        <input
          type="text"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: "8px",
            width: "250px",
            borderRadius: "6px 0 0 6px",
            border: "2px solid #d6a0a2",
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 12px",
            borderRadius: "0 6px 6px 0",
            border: "2px solid #d6a0a2",
            background: "#b87b7d",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Search
        </button>
      </form>

      {suggestions.length > 0 && (
        <ul
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "#f8f2ef",
            border: "2px solid #d6a0a2",
            borderRadius: "6px",
            maxHeight: "200px",
            overflowY: "auto",
            zIndex: 100,
            listStyle: "none",
            padding: 0,
            margin: "4px 0 0 0",
          }}
        >
          {suggestions.map((r) => (
            <li
              key={r.id}
              onClick={() => handleSuggestionClick(r.id)}
              style={{
                padding: "8px 12px",
                cursor: "pointer",
                borderBottom: "1px solid #d6a0a2",
                color: "#8a5f61",
              }}
              onMouseOver={(e) => (e.target.style.background = "#ddb8b9")}
              onMouseOut={(e) => (e.target.style.background = "#f8f2ef")}
            >
              {r.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
