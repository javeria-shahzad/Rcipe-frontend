
import React, { createContext, useReducer, useEffect } from "react";

export const AppContext = createContext();

const STORAGE_KEYS = {
  FAVORITES: "myapp_favorites",
  USER: "myapp_user",
};


function init() {
  let favorites = [];
  let user = null;

  try {
    const f = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    if (f) favorites = JSON.parse(f);
  } catch (e) {
    console.warn("Could not parse favorites from localStorage:", e);
    favorites = [];
  }

  try {
    const u = localStorage.getItem(STORAGE_KEYS.USER);
    if (u) user = JSON.parse(u);
  } catch (e) {
    console.warn("Could not parse user from localStorage:", e);
    user = null;
  }

  return { favorites, user };
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD_FAVORITE": {
    
      const exists = state.favorites.some((f) => f.id === action.payload.id);
      if (exists) return state;
      return { ...state, favorites: [...state.favorites, action.payload] };
    }

    case "REMOVE_FAVORITE":
      return {
        ...state,
        favorites: state.favorites.filter((r) => r.id !== action.payload.id),
      };

    case "LOGIN":
      return { ...state, user: action.payload };

    case "LOGOUT":
      return { ...state, user: null };

    case "SIGNUP":
      return { ...state, user: action.payload };

    default:
      return state;
  }
}

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, undefined, init);

  
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.FAVORITES,
        JSON.stringify(state.favorites)
      );
    } catch (e) {
      console.warn("Could not save favorites to localStorage:", e);
    }
  }, [state.favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(state.user));
    } catch (e) {
      console.warn("Could not save user to localStorage:", e);
    }
  }, [state.user]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

