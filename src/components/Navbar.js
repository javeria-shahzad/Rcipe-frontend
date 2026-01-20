import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState, useRef, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { FaHeart, FaUser, FaSearch, FaBars } from "react-icons/fa";

const Navbar = () => {
  const { state } = useContext(AppContext);
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);        
  const [query, setQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); 

  const categories = ["Pakistani", "Italian", "Korean", "Turkish", "English"];

  const searchRef = useRef(null);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const handleCategoryClick = (cat) => {
    navigate(`/category/${cat}`);
    setOpen(false);
    setMenuOpen(false);
    setShowSearch(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search/${query}`);
    setQuery("");
    setShowSearch(false);
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleDocClick = (e) => {
      if (mobileMenuRef.current && mobileMenuRef.current.contains(e.target)) return;
      if (searchRef.current && searchRef.current.contains(e.target)) return;
      if (dropdownRef.current && dropdownRef.current.contains(e.target)) return;
      setShowSearch(false);
      setOpen(false);
      setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleDocClick);
    return () => document.removeEventListener("mousedown", handleDocClick);
  }, []);

  const handleNavLinkClick = () => {
    setShowSearch(false);
    setOpen(false);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <button
        className="hamburger"
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen((prev) => !prev);
          setOpen(false);
          setShowSearch(false);
        }}
      >
        <FaBars />
      </button>

      <div className="nav-left">
        <div className="logo">
          <span className="cook-u">
            <span className="letter">C</span>
            <span className="letter">o</span>
            <span className="letter">o</span>
            <span className="letter">k</span>
          </span>
          <span className="les">les</span>
        </div>
      </div>

      <div className="nav-center">
        <NavLink
          to="/"
          onClick={handleNavLinkClick}
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Home
        </NavLink>

        <div className="dropdown" ref={dropdownRef}>
          <button
            className={`drop-btn ${open ? "active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setOpen((prev) => !prev);
              setShowSearch(false);
            }}
          >
            Recipes ▾
          </button>

          {open && (
            <div className="dropdown-menu">
              {categories.map((cat) => (
                <div
                  key={cat}
                  className="dropdown-item"
                  onClick={() => handleCategoryClick(cat)}
                >
                  {cat}
                </div>
              ))}
            </div>
          )}
        </div>

        <NavLink
          to="/about"
          onClick={handleNavLinkClick}
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          About Us
        </NavLink>
      </div>

      <div className="nav-right">
        <button
          className="icon-btn"
          onClick={(e) => {
            e.stopPropagation();
            setShowSearch((prev) => !prev);
            setOpen(false);
          }}
        >
          <FaSearch />
        </button>

        {showSearch && (
          <form
            ref={searchRef}
            onSubmit={handleSearch}
            className="search-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="text"
              autoFocus
              placeholder="Search recipe..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
        )}

        <NavLink to="/login" className="icon-btn" onClick={handleNavLinkClick}>
          <FaUser />
        </NavLink>

        <NavLink to="/favorites" className="icon-btn" onClick={handleNavLinkClick}>
          <FaHeart />
          <span className="fav-count">({state.favorites.length})</span>
        </NavLink>
      </div>

      {menuOpen && (
        <div
          className="mobile-menu"
          ref={mobileMenuRef}
          onClick={(e) => e.stopPropagation()}
        >
          <NavLink to="/" onClick={handleNavLinkClick}>
            Home
          </NavLink>

          <div className="dropdown-mobile">
            <button
              className="mobile-drop-btn"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((prev) => !prev);
              }}
            >
              Recipes ▾
            </button>

            {open && (
              <div className="dropdown-menu-mobile">
                {categories.map((cat) => (
                  <div
                    key={cat}
                    className="dropdown-item"
                    onClick={() => handleCategoryClick(cat)}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/about" onClick={handleNavLinkClick}>
            About
          </NavLink>

          <NavLink to="/login" onClick={handleNavLinkClick}>
            Profile
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
