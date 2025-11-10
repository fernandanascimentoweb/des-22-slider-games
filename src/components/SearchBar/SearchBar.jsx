import React from 'react'
import './searchbar.css'


export default function SearchBar() {
  return (
    <div className="search-bar">
      <input type="text" placeholder="Buscar" />
      <span>🔍</span>
    </div>
  );
}
